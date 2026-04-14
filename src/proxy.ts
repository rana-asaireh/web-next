import createMiddleware from 'next-intl/middleware';
import {type NextRequest, NextResponse} from 'next/server';
import {excludeLocaleFromPath, isPageInList, redirectToPage} from '@core-adapter/_lib/utils/general';
import {getRouting} from '@/i18n/routing';
import {apiInterceptor} from '@core-adapter/_lib/utils/interceptor';

import {LANGUAGES, FETCH_API_INTERCEPTOR_PREFIX} from '@core-adapter/_lib/constant/general';
import {IUserLightData} from '@users/_lib/models/user-data.interface';
import {
	AUTH_ROUTES,
	PROTECTED_MODULE_ROUTES,
	PUBLIC_MODULE_ROUTES,
	ROUTES
} from '@auth/_lib/constants/routes.constants';
import {getDefaultRoute} from '@auth/_lib/utils/routes-management';
import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';

/**
 * Middleware function that handles routing based on user authentication and locale.
 * @param {NextRequest} request - The incoming Next.js request object.
 * @returns {Response | ReturnType<typeof handleI18nRouting>} - A Response object for redirection or the result of handleI18nRouting.
 */
const proxy = async (request: NextRequest): Promise<Response | ReturnType<typeof handleI18nRouting>> => {
	const url = request.nextUrl.clone();
	let pathname = url.pathname;

	if (
		pathname.startsWith('/_next') ||
		pathname.includes('turbopack') ||
		pathname.includes('node_modules') ||
		pathname.endsWith('.js') ||
		pathname.endsWith('.map') ||
		pathname.startsWith('/api/')
	) {
		return NextResponse.next();
	}

	//here check first for 'lang' params  to check the lang in server side api call , then we will check the cookies
	const locale =
		request.nextUrl.searchParams.get('lang')?.toLowerCase() ||
		request.cookies.get('NEXT_LOCALE')?.value ||
		LANGUAGES?.en?.abbreviation;
	// Retrieve the current user cookie value
	const currentUserCookieValue = request.cookies.get('CURRENT_USER')?.value;
	const currentUser = JSON.parse(currentUserCookieValue ?? 'null') as IUserLightData;
	if (pathname.includes('/next-api')) {
		return NextResponse.next();
	}

	/**
	 * Creates middleware for handling internationalization (i18n) routing.
	 */
	const routing = await getRouting();
	const handleI18nRouting = createMiddleware(routing);

	// If no locale is found in the pathname, use the i18n routing handler
	if (!locale) {
		return handleI18nRouting(request);
	}

	if (pathname.includes(FETCH_API_INTERCEPTOR_PREFIX)) {
		return apiInterceptor({
			locale,
			request,
			currentUser: currentUserCookieValue
		});
	}

	// Remove the locale from the pathname
	pathname = excludeLocaleFromPath({pathname});

	// Check if the user is authenticated and the cookie is not expired
	const isAuthenticated = !!currentUser?.accessToken;

	const isAuthPage = isPageInList({
		pagesList: AUTH_ROUTES,
		pathname
	}) as boolean;

	const isLandingPage = pathname === '' || pathname === '/';

	if (isLandingPage) {
		return handleI18nRouting(request);
	}

	const isPublicModuleRoute = PUBLIC_MODULE_ROUTES.some((route) => pathname.startsWith(route));
	const isProtectedRoute =
		PROTECTED_MODULE_ROUTES.some((route) => pathname.startsWith(route)) && !isPublicModuleRoute;

	// If the user is authenticated and trying to access an auth route (like login or signup), redirect them to the appropriate page
	// If the user is authenticated and trying to access a protected route, allow access
	// If the user is unauthenticated and trying to access a protected route, redirect them to the login page
	if (isAuthPage && isAuthenticated) {
		const {type} = currentUser;

		return redirectToPage({
			url,
			locale,
			target: getDefaultRoute({
				type
			})
		});
	} else {
		const isAllowedAccessAuthRestrictedPagesRoutes = process.env.NEXT_PUBLIC_ALLOWED_OUTER_PAGES_ROUTES === 'true';
		if (!isAllowedAccessAuthRestrictedPagesRoutes && isAuthPage) {
			return redirectToPage({
				url,
				locale,
				target: ROUTES.NOT_FOUND
			});
		}

		if (isProtectedRoute && !isAuthenticated) {
			const redirectTo = request.nextUrl.pathname + request.nextUrl.search;
			url.searchParams.set('routeToRedirect', redirectTo);

			return redirectToPage({
				url,
				locale,
				withLocale: false,
				target: ANGULAR_ROUTES.AUTH
			});
		}
	}

	// Allow access to the requested page
	return handleI18nRouting(request);
};

export default proxy;

/**
 * Configuration for the middleware matcher to specify URL patterns.
 */
export const routes = {
	proxy: {
		matcher: ['/', '/(ar|en)/:path*', '/((?!_next|_vercel|.*\\..*).*)']
	}
};

import createMiddleware from 'next-intl/middleware';
import {type NextRequest, NextResponse} from 'next/server';
import {
	excludeLocaleFromPath,
	isPageInList,
	redirectToPage
} from '@core-adapter/_lib/utils/general';
import {handleMiddlewareRouting} from '@auth/_lib/utils/authorization-managment';
import {getRouting} from '@/i18n/routing';
import {locales} from '@/i18n/i18n-config';
import {apiInterceptor} from '@core-adapter/_lib/utils/interceptor';
import {AUTH_RESTRICTED_ROUTES} from '@auth/_lib/route-guard-containers';
import {
	LANGUAGES,
	FETCH_API_INTERCEPTOR_PREFIX
} from '@core-adapter/_lib/constant/general';
import {IUserLightData} from '@users/_lib/models/user-data.interface';
import {ROUTES} from '@auth/_lib/constants/constants';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/constant';

/**
 * Middleware function that handles routing based on user authentication and locale.
 * @param {NextRequest} request - The incoming Next.js request object.
 * @returns {Response | ReturnType<typeof handleI18nRouting>} - A Response object for redirection or the result of handleI18nRouting.
 */
const middleware = async (
	request: NextRequest
): Promise<Response | ReturnType<typeof handleI18nRouting>> => {
	const url = request.nextUrl.clone();
	let pathname = url.pathname;

	//here check first for 'lang' params  to check the lang in server side api call , then we will check the cookies
	const locale =
		request.nextUrl.searchParams.get('lang')?.toLowerCase() ||
		request.cookies.get('NEXT_LOCALE')?.value ||
		LANGUAGES?.en?.abbreviation;
	// Retrieve the current user cookie value
	const currentUserCookieValue = request.cookies.get('CURRENT_USER')?.value;
	const currentUser = JSON.parse(
		currentUserCookieValue ?? 'null'
	) as IUserLightData;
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
	pathname = excludeLocaleFromPath({locales, pathname});

	// Check if the user is authenticated and the cookie is not expired
	const isAuthenticated = !!currentUser?.accessToken;

	const isAuthRestrictedPage = isPageInList({
		pagesList: AUTH_RESTRICTED_ROUTES,
		pathname
	}) as boolean;

	const isLandingPage = pathname === '' || pathname === '/';

	if (isLandingPage) {
		return handleI18nRouting(request);
	}

	const protectedRoutes = [
		'/admin',
		'/dashboard',
		'/profile',
		'/settings',
		'/folders',
		'/agency',
		'/jobseeker'
	];

	const isProtectedRoute = protectedRoutes.some((route) =>
		pathname.startsWith(route)
	);

	// If the user is authenticated and trying to access an auth route (like login or signup), redirect them to the appropriate page
	// If the user is authenticated and trying to access a protected route, allow access
	// If the user is unauthenticated and trying to access a protected route, redirect them to the login page
	if (
		(isProtectedRoute && isAuthenticated) ||
		(isAuthRestrictedPage && isAuthenticated)
	) {
		const handleMiddlewareRoutingResponse = handleMiddlewareRouting({
			url,
			user: currentUser,
			locale,
			isAuthRestrictedPage,
			pathname
		});
		if (handleMiddlewareRoutingResponse) {
			return handleMiddlewareRoutingResponse;
		}
	} else {
		const isAllowedAccessAuthRestrictedPagesRoutes =
			process.env.NEXT_PUBLIC_ALLOWED_OUTER_PAGES_ROUTES === 'true';
		if (!isAllowedAccessAuthRestrictedPagesRoutes && isAuthRestrictedPage) {
			return redirectToPage({
				url,
				locale,
				target: PUBLIC_ROUTES.NOT_FOUND
			});
		}

		if (isProtectedRoute && !isAuthenticated) {
			return redirectToPage({
				url,
				locale,
				target: ROUTES.LOGIN
			});
		}
	}

	// Allow access to the requested page
	return handleI18nRouting(request);
};

/**
 * Configuration for the middleware matcher to specify URL patterns.
 */
export const config = {
	matcher: [
		// Enable a redirect to a matching locale at the root
		'/',
		// Set a cookie to remember the previous locale for all requests that have a locale prefix
		'/(ar|en)/:path*',

		// Enable redirects that add missing locales (e.g. `/pathnames` -> `/en/pathnames`)
		'/((?!_next|_vercel|.*\\..*).*)'
	]
};

export {middleware};

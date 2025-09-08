import createMiddleware from 'next-intl/middleware';
import {type NextRequest, NextResponse} from 'next/server';
import {
	excludeLocaleFromPath,
	redirectToPage,
	isPageInList
} from '@core-adapter/_lib/utils/general';
import {isAuthenticatedUser} from '@core-adapter/_lib/utils/client-storage-management';
import {handleMiddlewareRouting} from '@auth/_lib/utils/authorization-managment';
import {getRouting} from '@/i18n/routing';
import {locales} from '@/i18n/i18n-config';
import {isDynamicPublicPage} from '@auth/_lib/guards';
import {apiInterceptor} from '@core-adapter/_lib/utils/interceptor';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/constant';
import {
	ALLOWED_ROUTES,
	EMAILS_PAGES,
	OUTER_PAGES,
	PUBLIC_PAGES
} from '@auth/_lib/route-guard-containers';
import {
	LANGUAGES,
	FETCH_API_INTERCEPTOR_PREFIX
} from '@core-adapter/_lib/constant/general';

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
	const currentUser = request.cookies.get('CURRENT_USER')?.value;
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
		return apiInterceptor({locale, request, currentUser});
	}

	// Remove the locale from the pathname
	pathname = excludeLocaleFromPath({locales, pathname});

	// Check if the user is authenticated and the cookie is not expired
	const isAuthenticated = currentUser && isAuthenticatedUser(currentUser);

	const isOuterPage = isPageInList({
		pagesList: OUTER_PAGES,
		pathname
	}) as boolean;
	const isPublicPages = isPageInList({
		pagesList: PUBLIC_PAGES,
		pathname
	}) as boolean;
	const isEmailPages = isPageInList({
		pagesList: EMAILS_PAGES,
		pathname
	}) as boolean;
	const isLandingPage = pathname === '' || pathname === '/';
	const isAllowedDynamicPublicPage = isDynamicPublicPage({
		pathname,
		routeCheck: ALLOWED_ROUTES[pathname]
	});

	if (isLandingPage) {
		return handleI18nRouting(request);
	}

	if (isAuthenticated) {
		const user = currentUser ? JSON.parse(currentUser) : null;
		const handleMiddlewareRoutingResponse = handleMiddlewareRouting({
			url,
			user,
			locale,
			isOuterPage,
			pathname
		});
		if (handleMiddlewareRoutingResponse) {
			return handleMiddlewareRoutingResponse;
		}
	} else {
		// Check if the unauthenticated user is trying to access an outer page and outer pages are not allowed via env variable
		const isAllowedOuterPagesRoutes =
			process.env.NEXT_PUBLIC_ALLOWED_OUTER_PAGES_ROUTES === 'true';
		if (!isAllowedOuterPagesRoutes && isOuterPage) {
			return redirectToPage({
				url,
				locale,
				target: PUBLIC_ROUTES.NOT_FOUND
			});
		}

		// Check if the unauthenticated user is trying to access an inner page
		if (
			!isOuterPage &&
			!isPublicPages &&
			!isAllowedDynamicPublicPage &&
			!isEmailPages
		) {
			return redirectToPage({
				url,
				locale,
				target: PUBLIC_ROUTES.NOT_FOUND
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

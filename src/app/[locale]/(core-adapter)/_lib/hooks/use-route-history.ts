import {useRouter} from 'next/navigation';

/**
 * useRouteHistory
 *
 * A custom hook that provides a safe "go back" navigation mechanism.
 *
 * How it works:
 * - If the user *has* a previous entry in the browser history (`history.length > 1`),
 *   it will navigate back using `router.back()`.
 * - If the user *landed directly* on the current page (no previous history),
 *   it will instead redirect them to a provided fallback route.
 *
 * @returns An object exposing the `redirectToPreviousRoute` method.
 */
export const useRouteHistory = (): {
	redirectToPreviousRoute: ({defaultRoute}: {defaultRoute: string}) => void;
} => {
	const router = useRouter();

	/**
	 * Redirects user to previous route if one exists, otherwise navigates
	 * to the provided default/fallback route.
	 *
	 * @param {Object} params
	 * @param {string} params.defaultRoute - A safe fallback route (e.g. homepage, list page).
	 */
	const redirectToPreviousRoute = ({
		defaultRoute
	}: {
		defaultRoute: string;
	}) => {
		if (window.history.length > 1) {
			router.back();
		} else {
			router.push(defaultRoute);
		}
	};

	return {
		redirectToPreviousRoute
	};
};

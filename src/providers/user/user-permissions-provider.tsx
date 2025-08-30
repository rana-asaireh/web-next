'use client';

import {
	createContext,
	JSX,
	useCallback,
	useContext,
	useLayoutEffect,
	useState
} from 'react';
import {usePathname, useRouter} from 'next/navigation';
// import {getLocalStorage, getSessionStorage} from '@bloovo/web-core/utils';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/constant';
import {
	IUserLoginData,
	IUserPermissionsContext
} from '@users/_lib/models/user-data.interface';
import {isAllowedRoute} from '@auth/_lib/utils/authorization-managment';
import {useCurrentUser} from '../current-user-provider';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {getLocalStorage, getSessionStorage} from '@bloovo/web-core/utils';

/**
 * Context value type for user permissions
 * Provides permissions array
 */

const UserPermissionsContext = createContext<
	IUserPermissionsContext | undefined
>(undefined);

/**
 * Provider component that manages user permissions and route authorization
 *
 * This component:
 * 1. Fetches user permissions from localStorage
 * 2. Validates current guard route with user permissions
 * 3. Redirects to 404 if user lacks permission for current route
 * 4. Provides permissions data to child components via context
 *
 * @param children - React components that need access to permissions
 */
export const UserPermissionsProvider = ({
	children
}: {
	children: React.ReactNode;
}): JSX.Element => {
	const [permissions, setPermissions] = useState<string[]>([]);
	const [isAllowedToAccessRoute, setIsAllowedToAccessRoute] = useState(false);

	const pathname = usePathname();
	const router = useRouter();
	// Get current user from parent context
	const {user} = useCurrentUser();

	/**
	 * Fetches permissions from localStorage and updates state
	 * Memoized to prevent recreation on every render
	 */
	const fetchPermissions = useCallback(() => {
		const permissionsList = (getLocalStorage({
			name: 'permissions'
		}) ||
			getSessionStorage({
				name: 'permissions'
			})) as string[];
		setPermissions(permissionsList || []);
	}, []);

	/**
	 * useLayoutEffect ensures permission check happens before browser paint
	 * This prevents flash of unauthorized content
	 */
	useLayoutEffect(() => {
		// Fetch permissions if not loaded
		if (!permissions?.length) fetchPermissions();

		// Check if current route is allowed for user with their permissions
		const isAllowed = isAllowedRoute({
			pathname,
			user: {...user, permissions} as IUserLoginData
		});

		setIsAllowedToAccessRoute(isAllowed);

		if (user && !isAllowed) {
			router.replace(
				getRouteWithLocale({route: PUBLIC_ROUTES.NOT_FOUND})
			);
		}
	}, [pathname, user]);

	return (
		<UserPermissionsContext.Provider
			value={{permissions, fetchPermissions}}
		>
			{/* Only render children if route is authorized */}
			{isAllowedToAccessRoute && children}
		</UserPermissionsContext.Provider>
	);
};

/**
 * Custom hook to access user permissions context
 *
 * @returns An object containing user permissions and a function to fetch them
 */
export const useUserPermissions = (): {
	permissions: string[] | undefined;
	fetchPermissions: () => void;
} => {
	const context = useContext(UserPermissionsContext);
	if (!context) {
		throw new Error(
			'useUserPermissions must be used within a UserPermissionsProvider'
		);
	}

	return context;
};

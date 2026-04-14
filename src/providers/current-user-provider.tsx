'use client';

import {createContext, JSX, useContext, useEffect} from 'react';
import {usePathname} from 'next/navigation';
import {IUserLightData, IUserFullData} from '@users/_lib/models/user-data.interface';
import {useLayoutGuard} from '@auth/_lib/hooks/use-layout-guard';
import {useCurrentUser} from '@users/_lib/hooks/use-current-user';
import PageLoading from '@locale/loading';
import {hasUserInStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {removeUserCookie} from '@auth/_lib/utils/authorization-managment';

const UserContext = createContext<
	| {
			userLightData: IUserLightData;
			userFullData: IUserFullData;
			loading: boolean;
			permissions: string[];
	  }
	| undefined
>(undefined);

export const UserProvider = ({
	children,
	isWebSiteSettingsLoaded
}: {
	children: React.ReactNode;
	isWebSiteSettingsLoaded?: boolean;
}): JSX.Element => {
	const {currentUserPermissions: permissions, userLightData, userFullData, loading} = useCurrentUser();
	const {isAllowedToAccessRoute, isPermissionCheckComplete} = useLayoutGuard({
		userFullData: {...userFullData, permissions, accessToken: userLightData?.accessToken} as IUserFullData,
		isWebSiteSettingsLoaded
	});
	const pathname = usePathname();

	const syncCookieWithStorage = async (): Promise<void> => {
		if (userLightData && !hasUserInStorage()) {
			await removeUserCookie();
			window.location.reload();
		}
	};

	const handleVisibilityChange = (): void => {
		if (document.visibilityState === 'visible') {
			syncCookieWithStorage();
		}
	};

	// Prevent rendering protected content until permission check is complete
	// This eliminates the flash of unauthorized content during authentication flow
	const shouldRenderChildren = isPermissionCheckComplete && isAllowedToAccessRoute;

	const pageLoading = loading || !isPermissionCheckComplete || !isWebSiteSettingsLoaded;

	// Sync cookie with storage - redirect to auth if no user is found
	useEffect(() => {
		syncCookieWithStorage();
		document.addEventListener('visibilitychange', handleVisibilityChange);

		return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
	}, [userLightData, pathname]);

	return (
		<UserContext.Provider
			value={{
				userLightData: userLightData as IUserFullData,
				userFullData: userFullData as IUserFullData,
				loading,
				permissions
			}}
		>
			{pageLoading && <PageLoading />}
			{!pageLoading && shouldRenderChildren && children}
		</UserContext.Provider>
	);
};

export const useCurrentUserContext = (): {
	userLightData: IUserLightData | undefined;
	userFullData: IUserFullData | undefined;
	loading: boolean;
	permissions: string[];
} => {
	const context = useContext(UserContext);
	if (!context) {
		throw new Error('useCurrentUserContext must be used within a UserProvider');
	}

	return context;
};

'use client';

import {createContext, JSX, useContext} from 'react';
import {
	IUserLightData,
	IUserFullData
} from '@users/_lib/models/user-data.interface';
import {useLayoutGuard} from '@auth/_lib/hooks/use-layout-guard';
import {useCurrentUser} from '@users/_lib/hooks/use-current-user';
import PageLoading from '@locale/loading';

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
	isLoadingSettings
}: {
	children: React.ReactNode;
	isLoadingSettings?: boolean;
}): JSX.Element => {
	const {
		currentUserPermissions: permissions,
		userLightData,
		userFullData,
		loading
	} = useCurrentUser();
	const {isAllowedToAccessRoute, isPermissionCheckComplete} = useLayoutGuard({
		userFullData: {...userFullData, permissions} as IUserFullData
	});

	// Prevent rendering protected content until permission check is complete
	// This eliminates the flash of unauthorized content during authentication flow
	const shouldRenderChildren =
		isPermissionCheckComplete && isAllowedToAccessRoute;

	const pageLoading =
		loading || !isPermissionCheckComplete || isLoadingSettings;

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
		throw new Error(
			'useCurrentUserContext must be used within a UserProvider'
		);
	}

	return context;
};

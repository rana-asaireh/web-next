'use client';

import {createContext, JSX, useContext} from 'react';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import {useLayoutGuard} from '@auth/_lib/hooks/use-layout-guard';
import {useCurrentUser} from '@/app/[locale]/(users)/_lib/hooks/use-current-user';

const UserContext = createContext<
	| {
			userLightData: IUserLoginData;
			userFullData: IUserLoginData;
			loading: boolean;
			permissions: string[];
	  }
	| undefined
>(undefined);

export const UserProvider = ({
	children
}: {
	children: React.ReactNode;
}): JSX.Element => {
	const {
		currentUserPermissions: permissions,
		userLightData,
		userFullData,
		loading
	} = useCurrentUser();
	const {isAllowedToAccessRoute} = useLayoutGuard({
		userLightData,
		permissions
	});

	return (
		<UserContext.Provider
			value={{
				userLightData: userLightData as IUserLoginData,
				userFullData: userFullData as IUserLoginData,
				loading,
				permissions
			}}
		>
			{isAllowedToAccessRoute && children}
		</UserContext.Provider>
	);
};

export const useCurrentUserContext = (): {
	userLightData: IUserLoginData | undefined;
	userFullData: IUserLoginData | undefined;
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

'use client';

import {useState, useEffect} from 'react';
import {kbFetch} from '@bloovo/web-core/utils';
import {
	IUserLightData,
	IUserFullData
} from '@users/_lib/models/user-data.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getAllUserPermissionNames} from '../utils/user-permissions';
import {decryptUserData} from '@auth/_lib/utils/user-encryption';
import {CURRENT_USER_APIS} from '../constants/apis';
import {IUseCurrentUserReturn} from '../models/user.interface';
import {usePathname} from 'next/navigation';
import {ROUTES} from '@/app/[locale]/auth/_lib/constants/routes.constants';

/**
 * WARNING: This hook Should only use in current-user-provider
 * as it will make multiple requests if used in multiple components
 * Custom hook for managing current user state
 * Provides a lightweight fetch method for retrieving user data and permissions
 *
 */
export const useCurrentUser = (): IUseCurrentUserReturn => {
	const pathname = usePathname();
	const [userLightData, setUserLightData] = useState<
		IUserLightData | undefined
	>(undefined);
	const [fullUserData, setFullUserData] = useState<IUserFullData | undefined>(
		undefined
	);
	const [loadingLightData, setLoadingLightData] = useState<boolean>(false);
	const [currentUserPermissions, setCurrentUserPermissions] = useState<
		string[]
	>([]);

	/**
	 * Fetches user data from cookie API
	 * Sets user state and loading flag
	 */
	const fetchUserLightData = async () => {
		const {data: user} = await kbFetch<{data: IUserLightData}>(
			CURRENT_USER_APIS.CURRENT_USER_COOKIE_DATA,
			{},
			process.env.NEXT_PUBLIC_FRONTEND_ENV
		);
		setUserLightData(user);
		setLoadingLightData(false);
	};

	/**
	 * Fetches user data from /me API
	 */
	const {data: currentUser, isLoading: loadingFullData} = useKbFetch<{
		user: string;
	}>({
		url: CURRENT_USER_APIS.ME,
		shouldHitApi: !!userLightData?.accessToken
	});

	useEffect(() => {
		if (!currentUser?.user) return;
		const decryptedUserData = decryptUserData({
			user: currentUser.user
		});

		if (!decryptedUserData) return;
		const {roles} = decryptedUserData;
		const formattedPermissions = getAllUserPermissionNames({roles});
		setCurrentUserPermissions(formattedPermissions);
		setFullUserData({
			...decryptedUserData,
			permissions: formattedPermissions
		});
	}, [currentUser?.user]);

	useEffect(() => {
		if (pathname.includes(ROUTES.LOGIN)) {
			setUserLightData(undefined);
			setLoadingLightData(false);

			return;
		}
		if (!userLightData?.accessToken) fetchUserLightData();
	}, [pathname, userLightData?.accessToken]);

	return {
		userFullData: fullUserData,
		userLightData,
		currentUserPermissions,
		loading: loadingLightData || loadingFullData
	};
};

'use client';

import {useState, useEffect} from 'react';
import {kbFetch} from '@bloovo/web-core/utils';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getAllUserPermissionNames} from '../utils/user-permissions';
import {decryptUserData} from '@auth/_lib/utils/user-encryption';
import {CURRENT_USER_APIS} from '../constants/apis';
import {IUseCurrentUserReturn} from '../models/user.interface';
import {usePathname} from 'next/navigation';

/**
 * Custom hook for managing current user state
 * Provides a lightweight fetch method for retrieving user data and permissions
 */
export const useCurrentUser = (): IUseCurrentUserReturn => {
	const pathname = usePathname();
	const [userLightData, setUserLightData] = useState<
		IUserLoginData | undefined
	>(undefined);
	const [fullUserData, setFullUserData] = useState<
		IUserLoginData | undefined
	>(undefined);
	const [loading, setLoading] = useState<boolean>(false);
	const [currentUserPermissions, setCurrentUserPermissions] = useState<
		string[]
	>([]);

	/**
	 * Fetches user data from cookie API
	 * Sets user state and loading flag
	 */
	const fetchUserLightData = async () => {
		const {data: user} = await kbFetch<{data: IUserLoginData}>(
			`/next-api/cookie?cookieName=CURRENT_USER`,
			{},
			process.env.NEXT_PUBLIC_FRONTEND_ENV
		);
		setUserLightData(user);
		setLoading(false);
	};

	/**
	 * Fetches user data from /me API
	 */
	const {data: currentUser, isLoading} = useKbFetch<{user: string}>({
		url: CURRENT_USER_APIS.ME,
		shouldHitApi: !!userLightData?.accessToken && !fullUserData
	});

	useEffect(() => {
		if (currentUser?.user) {
			const decryptedUserData = decryptUserData({
				user: currentUser?.user as string
			});
			setFullUserData(decryptedUserData);
			const {roles} = decryptedUserData as IUserLoginData;
			const formattedPermissions = getAllUserPermissionNames({roles});
			setCurrentUserPermissions(formattedPermissions);
		}
	}, [currentUser?.user]);

	useEffect(() => {
		if (!userLightData?.accessToken) fetchUserLightData();
	}, [pathname]);

	return {
		userFullData: fullUserData,
		userLightData,
		currentUserPermissions,
		loading: loading || isLoading,
		fetchUserLightData,
		setUserLightData,
		setLoading
	};
};

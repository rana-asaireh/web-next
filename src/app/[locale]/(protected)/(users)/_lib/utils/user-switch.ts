import {IUserApiResponse} from '@users/_lib/models/user.interface';
import {decryptUserData} from '@auth/_lib/utils/user-encryption';
import {setCurrentUser} from '@users/_lib/utils/users-management';
import {setUserDataStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {getDefaultRoute, redirectToDefaultPage} from '@auth/_lib/utils/routes-management';
import {broadcast} from '@core-adapter/_lib/utils/broadcast';
import {IUserLightData} from '@users/_lib/models/user-data.interface';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {CURRENT_USER_APIS} from '../constants/apis';
import {mutate} from 'swr';
import {clearGlobalSwrCache} from '@core-adapter/_lib/utils/swr';

/**
 * Shared utility function for handling user state updates after account switching or delegation.
 * This function centralizes the common logic for:
 * - Processing API response
 * - Updating user storage and current user data
 * - Revalidating user data
 * - Redirecting to appropriate default page
 *
 * @param userSwitchResponse - The response from the switch/delegation API
 * @param currentUserData - Current user light data for remember me preference
 */
export const handleUserStateUpdate = async ({
	userSwitchResponse,
	currentUserData,
	router
}: {
	userSwitchResponse: IUserApiResponse;
	currentUserData: IUserLightData;
	router: AppRouterInstance;
}): Promise<void> => {
	const {refresh_token, token, user} = userSwitchResponse;
	const currentUser = decryptUserData({user});
	// Update user storage with new tokens and user data
	setUserDataStorage({
		user: {user: currentUser, token, refresh_token},
		remember: currentUserData?.rememberMe || false
	});

	// Update current user state
	await setCurrentUser({
		userData: {
			...currentUser,
			accessToken: token,
			refreshToken: refresh_token
		},
		remember: currentUserData?.rememberMe || false
	});

	// Clear all SWR caches to prevent session data leakage between different user contexts
	await clearGlobalSwrCache();
	// Revalidate user-related data
	await mutate(CURRENT_USER_APIS.ME);
	const userType = currentUser.type;
	const redirectTo = getDefaultRoute({type: userType});
	broadcast('auth-change', {userType, redirectTo});

	// Redirect to default page based on user type
	redirectToDefaultPage({
		userType,
		router,
		withLocale: false
	});
};

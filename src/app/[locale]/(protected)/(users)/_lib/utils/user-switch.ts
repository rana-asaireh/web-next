import {IUserApiResponse} from '@users/_lib/models/user.interface';
import {decryptUserData} from '@auth/_lib/utils/user-encryption';
import {setCurrentUser} from '@users/_lib/utils/users-management';
import {setUserDataStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {getUserDefaultPagePath} from '@auth/_lib/utils/default-routes';
import {broadcast} from '@core-adapter/_lib/utils/broadcast';
import {IUserLightData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {getAllUserPermissionNames} from '@users/_lib/utils/user-permissions';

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
 * @param websiteSettings - Required for permission-aware default routes (same as login)
 */
export const handleUserStateUpdate = async ({
	userSwitchResponse,
	currentUserData,
	websiteSettings
}: {
	userSwitchResponse: IUserApiResponse;
	currentUserData: IUserLightData;
	websiteSettings: IWebsiteSettings;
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

	const userType = currentUser.type;
	const permissions = userType === USER_TYPE.ADMIN ? getAllUserPermissionNames({roles: currentUser.roles}) : [];
	const redirectTo = getUserDefaultPagePath({user: {...currentUser, permissions}, websiteSettings});
	broadcast('auth-change', {userType, redirectTo});

	window.location.href = redirectTo;
};

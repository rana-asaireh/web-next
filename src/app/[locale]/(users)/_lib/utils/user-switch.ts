import {IUserSwitchApiResponse} from '@users/_lib/models/user.interface';
import {decryptUserData} from '@auth/_lib/utils/user-encryption';
import {setCurrentUser} from '@users/_lib/utils/users-management';
import {setUserDataStorage} from '@/app/[locale]/(core-adapter)/_lib/utils/client-storage-managment';
import {redirectToDefaultPage} from '@auth/_lib/utils/routes-management';
import {IUserLightData} from '@users/_lib/models/user-data.interface';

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
 * @param revalidateUserData - Function to revalidate full user data
 */
export const handleUserStateUpdate = async ({
	userSwitchResponse,
	currentUserData,
	revalidateUserData
}: {
	userSwitchResponse: IUserSwitchApiResponse;
	currentUserData: IUserLightData;
	revalidateUserData: () => Promise<void>;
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

	// Revalidate full user data to ensure consistency
	await revalidateUserData();

	// Redirect to default page based on user type
	redirectToDefaultPage({userType: currentUser.type});
};

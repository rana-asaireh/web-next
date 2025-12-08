import {kbFetch} from '@bloovo/web-core/utils';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {IUserApiResponse} from '@users/_lib/models/user.interface';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {handleUserStateUpdate} from '@users/_lib/utils/user-switch';
import {useRouter} from 'next/navigation';
import {broadcast} from '@core-adapter/_lib/utils/broadcast';

/**
 * Custom hook for handling user account type switching functionality.
 *
 * This hook provides functionality for:
 * - Switching between admin and jobseeker account types
 *
 * @returns An object containing account type switching functions:
 * - `toggleUserAccountType` - Switches between admin and jobseeker account types
 */
export const useAccountTypeSwitching = (): {
	toggleUserAccountType: () => Promise<void>;
} => {
	const {userLightData} = useCurrentUserContext();
	const router = useRouter();
	/**
	 * Toggles user account type between admin and jobseeker.
	 * This allows admins to switch to a jobseeker view and vice versa,
	 * maintaining the same user but changing their role context.
	 */
	const toggleUserAccountType = async () => {
		if (!userLightData) return;
		const apiResponse = await kbFetch<IUserApiResponse>(CURRENT_USER_APIS.SWITCH_USER, {
			method: 'POST'
		});
		broadcast('user-type-change');
		await handleUserStateUpdate({
			userSwitchResponse: apiResponse,
			currentUserData: userLightData,
			router
		});
	};

	return {
		toggleUserAccountType
	};
};

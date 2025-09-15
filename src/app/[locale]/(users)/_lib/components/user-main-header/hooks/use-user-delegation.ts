import {kbFetch} from '@bloovo/web-core/utils';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {IUserSwitchApiResponse} from '@users/_lib/models/user.interface';
import {useCurrentUser} from '@users/_lib/hooks/use-current-user';
import {handleUserStateUpdate} from '@users/_lib/utils/user-switch';

/**
 * Custom hook for handling user delegation functionality.
 *
 * This hook provides functionality for:
 * - Delegating to other user accounts (admin impersonation)
 * - Returning to the main account from delegation
 *
 * @returns An object containing user delegation functions:
 * - `delegateUser` - Delegates to another user account or returns to main account
 */
export const useUserDelegation = (): {
	delegateUser: ({userId}: {userId?: string}) => Promise<void>;
} => {
	const {userLightData, revalidateFullUserData} = useCurrentUser();

	/**
	 * Switches to a delegated user account or returns to main account.
	 * - If userId is provided: delegates to that specific user account
	 * - If userId is empty/undefined: returns to the main account from delegation
	 * This allows admins to temporarily work as other users while maintaining audit trails.
	 *
	 * @param params.userId - Optional user ID to delegate to. If omitted, returns to main account
	 */
	const delegateUser = async ({userId}: {userId?: string}) => {
		if (!userLightData) return;
		let body;
		if (userId) {
			body = JSON.stringify({delegation_user: userId});
		}

		const apiResponse = await kbFetch<IUserSwitchApiResponse>(
			CURRENT_USER_APIS.DELEGATE_USER,
			{
				method: 'POST',
				body
			}
		);

		await handleUserStateUpdate({
			userSwitchResponse: apiResponse,
			currentUserData: userLightData,
			revalidateUserData: revalidateFullUserData
		});
	};

	return {
		delegateUser
	};
};

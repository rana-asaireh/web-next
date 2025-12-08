import {kbFetch} from '@bloovo/web-core/utils';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {IUserApiResponse} from '@users/_lib/models/user.interface';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {handleUserStateUpdate} from '@users/_lib/utils/user-switch';
import {useRouter} from 'next/navigation';
import {broadcast} from '@core-adapter/_lib/utils/broadcast';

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
	const {userLightData} = useCurrentUserContext();
	const router = useRouter();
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

		const apiResponse = await kbFetch<IUserApiResponse>(CURRENT_USER_APIS.DELEGATE_USER, {
			method: 'POST',
			payload: {delegation_user: userId}
		});

		broadcast('delegation-change', {userId});
		await handleUserStateUpdate({
			userSwitchResponse: apiResponse,
			currentUserData: userLightData,
			router
		});
	};

	return {
		delegateUser
	};
};

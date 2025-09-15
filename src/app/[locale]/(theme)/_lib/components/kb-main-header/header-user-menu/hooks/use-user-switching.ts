import {kbFetch} from '@bloovo/web-core/utils';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {IUserSwitchApiResponse} from '@users/_lib/models/user.interface';
import {decryptUserData} from '@auth/_lib/utils/user-encryption';
import {setCurrentUser} from '@users/_lib/utils/users-management';
import {setUserDataStorage} from '@/app/[locale]/auth/_lib/utils/user-storage';
import {redirectToAngularPage} from '@users/_lib/utils/user';
import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';
import {isAdmin, isJobSeeker} from '@users/_lib/utils/user-type';
import {UserType} from '@users/_lib/models/user.type';
import {
	IAdminUserData,
	IJobseekerUserData
} from '@users/_lib/models/user-data.interface';
import {useCurrentUser} from '@users/_lib/hooks/use-current-user';

/**
 * Custom hook for handling all user switching functionality including account type switching and user delegation.
 *
 * This hook provides functionality for:
 * - Switching between admin and jobseeker account types
 * - Delegating to other user accounts (admin impersonation)
 * - Redirecting users to appropriate default pages based on their type
 *
 * @returns An object containing user switching functions:
 * - `toggleUserAccountType` - Switches between admin and jobseeker account types
 * - `delegateUser` - Delegates to another user account or returns to main account
 * - `redirectToDefaultPage` - Redirects user to their default page based on user type
 *
 * @example
 * ```typescript
 * const { toggleUserAccountType, delegateUser, redirectToDefaultPage } = useUserSwitching();
 *
 * // Switch between admin and jobseeker
 * await toggleUserAccountType();
 *
 * // Delegate to specific user
 * await delegateUser({ userId: 'user123' });
 *
 * // Return to main account from delegation
 * await delegateUser({ userId: undefined });
 *
 * // Redirect to default page
 * redirectToDefaultPage({ userType: UserType.ADMIN });
 * ```
 */
export const useUserSwitching = (): {
	toggleUserAccountType: () => Promise<void>;
	delegateUser: ({userId}: {userId?: string}) => Promise<void>;
	redirectToDefaultPage: ({userType}: {userType: UserType}) => void;
} => {
	const {userLightData, revalidateFullUserData} = useCurrentUser();

	/**
	 * Redirects user to their default page based on user type.
	 *
	 * @param params.userType - The type of user (admin, jobseeker, etc.)
	 */
	const redirectToDefaultPage = ({userType}: {userType: UserType}) => {
		if (isAdmin({userType})) {
			redirectToAngularPage({link: ANGULAR_ROUTES.ADMIN_DASHBOARD});
		} else if (isJobSeeker({userType})) {
			redirectToAngularPage({link: ANGULAR_ROUTES.JOB_SEEKER_PROFILE});
		}
	};

	/**
	 * Shared handler for updating user state after any type of switching.
	 * Handles token updates, user data storage, and state revalidation.
	 *
	 * @param sendSwitchUserApi - Function that returns a promise with user switch API response
	 *
	 * @private
	 */
	const handleUserSwitch = async (
		sendSwitchUserApi: () => Promise<IUserSwitchApiResponse>
	) => {
		const {refresh_token, token, user} = await sendSwitchUserApi();
		const currentUser = decryptUserData({user}) as IAdminUserData &
			IJobseekerUserData;

		setUserDataStorage({
			user: {user: currentUser, token, refresh_token},
			remember: userLightData?.rememberMe || false
		});

		await setCurrentUser({
			userData: {
				...currentUser,
				accessToken: token,
				refreshToken: refresh_token,
				completed: currentUser?.completed
			},
			remember: userLightData?.rememberMe || false
		});

		await revalidateFullUserData();
		redirectToDefaultPage({userType: currentUser.type});
	};

	/**
	 * API call to switch between admin and jobseeker accounts.
	 *
	 * @private
	 */
	const switchUserApi = async () => {
		return await kbFetch<IUserSwitchApiResponse>(
			CURRENT_USER_APIS.SWITCH_USER,
			{
				method: 'POST'
			}
		);
	};

	/**
	 * API call to delegate to another user account.
	 *
	 * @param params.userId - Optional user ID to delegate to. If omitted, returns to main account
	 * @private
	 */
	const delegateUserApi = async ({userId}: {userId?: string}) => {
		let body;
		if (userId) {
			body = JSON.stringify({delegation_user: userId});
		}

		return await kbFetch<IUserSwitchApiResponse>(
			CURRENT_USER_APIS.DELEGATE_USER,
			{
				method: 'POST',
				body
			}
		);
	};

	/**
	 * Toggles user account type between admin and jobseeker.
	 * This allows admins to switch to a jobseeker view and vice versa,
	 * maintaining the same user but changing their role context.
	 */
	const toggleUserAccountType = async () => {
		await handleUserSwitch(switchUserApi);
	};

	/**
	 * Switches to a delegated user account or returns to main account.
	 * - If userId is provided: delegates to that specific user account
	 * - If userId is empty/undefined: returns to the main account from delegation
	 * This allows admins to temporarily work as other users while maintaining audit trails.
	 *
	 * @param params.userId - Optional user ID to delegate to. If omitted, returns to main account
	 */
	const delegateUser = async ({userId}: {userId?: string}) => {
		await handleUserSwitch(() => delegateUserApi({userId}));
	};

	return {
		toggleUserAccountType,
		delegateUser,
		redirectToDefaultPage
	};
};

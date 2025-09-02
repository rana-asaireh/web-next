import {useLocale, useTranslations} from 'next-intl';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {
	IAdminUserData,
	IJobseekerUserData,
	IRole,
	IUserLoginData
} from '@users/_lib/models/user-data.interface';
import {isPageInList, kbFetch} from '@bloovo/web-core/utils';
import {USER_APIS} from '@users/_lib/constants/apis';
import {IUserSwitchApiResponse} from '@users/_lib/models/user.interface';
import {decryptUserData} from '@auth/_lib/utils/user-encryption';
import {setUserDataToken} from '@auth/_lib/utils/token-management';
import {useCurrentUser} from '@/providers/current-user-provider';
import {setUserPermissionsStorage} from '@auth/_lib/utils/user-permissions';
import {usePathname} from 'next/navigation';
import {setCurrentUserInStorage} from '@users/_lib/utils/user-client-storage-management';
import {getAllUserPermissionNames} from '@users/_lib/utils/user-permissions';
import {redirectToAngularPage} from '@users/_lib/utils/user';
import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';
import {getMainHeaderUserMenuItems} from '@theme/_lib/utils/header';
import {IUserMenuItem} from '@theme/_lib/model/header.interface';
import {isAdmin, isJobSeeker} from '@users/_lib/utils/user-type';
import {getUserRoles} from '@users/_lib/utils/user-roles';
import {UserType} from '@users/_lib/models/user.type';
import {PUBLIC_PAGES} from '@auth/_lib/route-guard-containers';
import {generateUserDataWithoutPermissions} from '@/app/[locale]/(users)/_lib/utils/users-management';

/**
 * Custom hook to manage the user menu in the main header.
 *
 * This hook processes user data and application settings to generate a dynamic
 * user menu. It determines which menu items to display based on the user's role,
 * profile completion status, and system-wide feature flags. It also formats
 * the display of user roles for admin users.
 *
 * @param {IUserLoginData} [props.user] - The logged-in user's data.
 * @returns {{ userMenuItems: IUserMenuItem[]; userRoles: string; }} An object containing the user menu items and formatted user roles.
 */
export const useHeaderUserMenu = ({
	user
}: {
	user?: IUserLoginData;
}): {
	userRoles: string;
	userMenuItems: IUserMenuItem[];
} => {
	const t = useTranslations('auth');
	const locale = useLocale();
	const {settings} = useWebsiteSettings();
	const {fetchUser} = useCurrentUser();
	const pathname = usePathname();
	const {
		delegation_feature: isDelegationFeatureEnabled = false,
		jobseeker_view_enabled: jobseekerViewEnabled = false
	} = settings || {};

	const {
		roles,
		type: userType,
		delegated_users: delegationUsersList,
		is_user_switched,
		completed,
		confirmation_date,
		delegatee,
		refreshToken,
		_id: userId
	} = (user as IAdminUserData & IJobseekerUserData) || {};

	const isAdminUser = isAdmin({userType});
	const canSwitchUserAccountType =
		jobseekerViewEnabled &&
		(isAdminUser || (isJobSeeker({userType}) && is_user_switched));
	const isProfileCompleted = !!(completed && confirmation_date);
	const isPublicPage = isPageInList({
		pagesList: PUBLIC_PAGES,
		pathname
	}) as boolean;

	/**
	 * Shared handler for updating user state after switching or delegation.
	 * Accepts an API call function that returns the user/token payload.
	 */
	const handleUserSwitchOrDelegation = async (
		sendSwitchUserApi: () => Promise<IUserSwitchApiResponse>
	) => {
		const {refresh_token, token, user} = await sendSwitchUserApi();
		const currentUser = decryptUserData({user}) as IAdminUserData &
			IJobseekerUserData;

		setCurrentUserInStorage({
			userStorageData: {user: currentUser, token, refresh_token}
		});

		const {
			first_name,
			last_name,
			_id,
			middle_name,
			full_name,
			confirmed,
			profile_picture,
			type,
			is_user_switched,
			is_delegated,
			delegatee
		} = currentUser;

		let roles = [];
		if (USER_TYPE.ADMIN === type) {
			setUserPermissionsStorage({
				permissions: getAllUserPermissionNames({
					roles: currentUser.roles as IRole[]
				})
			});
			const user = await generateUserDataWithoutPermissions({
				user: currentUser
			});
			roles = user?.roles || [];
		}
		await setUserDataToken({
			currentUser: {
				first_name,
				last_name,
				_id,
				middle_name,
				full_name,
				confirmed,
				type,
				profile_picture,
				accessToken: token,
				refreshToken: refresh_token,
				is_user_switched,
				is_delegated,
				delegatee,
				roles,
				delegated_users: delegationUsersList // delegate_users not return when do delegation, so we take the main one!
			} as IAdminUserData & IJobseekerUserData
		});

		await fetchUser();

		redirectToDefaultPage({userType: type});
	};
	// TODO : we should edit routes when refactor the pages
	const redirectToDefaultPage = ({userType}: {userType: UserType}) => {
		if (isAdmin({userType})) {
			redirectToAngularPage({link: ANGULAR_ROUTES.ADMIN_DASHBOARD});
		} else if (isJobSeeker({userType})) {
			redirectToAngularPage({link: ANGULAR_ROUTES.JOB_SEEKER_PROFILE});
		}
	};

	/**
	 * Switches user context (admin <-> jobseeker).
	 */
	const switchUser = async () => {
		await handleUserSwitchOrDelegation(switchUserApi);
	};

	/**
	 * Delegates user context to another user.
	 */
	const delegateUser = async ({userId}: {userId?: string}) => {
		await handleUserSwitchOrDelegation(() => delegateUserApi({userId}));
	};

	const switchUserApi = async () => {
		return await kbFetch<IUserSwitchApiResponse>(USER_APIS.SWITCH_USER, {
			method: 'POST'
		});
	};

	// Calls the API to delegate user context to another user
	const delegateUserApi = async ({userId}: {userId?: string}) => {
		let body;
		if (userId) {
			body = JSON.stringify({delegation_user: userId});
		}

		return await kbFetch<IUserSwitchApiResponse>(USER_APIS.DELEGATE_USER, {
			method: 'POST',
			body
		});
	};

	const userMenuItems = getMainHeaderUserMenuItems({
		canSwitchUserAccountType,
		delegationUsersList,
		isDelegationFeatureEnabled,
		isProfileCompleted,
		isPublicPage,
		isDelegated: !!delegatee,
		userType,
		userId,
		refreshToken,
		redirectToDefaultPage,
		switchUser,
		delegateUser,
		t
	});

	const userRoles = isAdminUser
		? getUserRoles({
			roles,
			userType,
			locale,
			t
		})
		: '';

	return {
		userMenuItems,
		userRoles
	};
};

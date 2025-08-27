import {useLocale, useTranslations} from 'next-intl';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {
	IAdminUserData,
	IJobseekerUserData,
	IRole,
	IUserLoginData
} from '@users/_lib/models/user-data.interface';
import {kbFetch} from '@bloovo/web-core/utils';
import {USER_APIS} from '@users/_lib/constants/apis';
import {IUserSwitchApiResponse} from '@users/_lib/models/user.interface';
import {decryptUserData} from '@auth/_lib/utils/user-encryption';
import {setUserDataToken} from '@auth/_lib/utils/token-management';
import {useCurrentUser} from '@/providers/current-user-provider';
import {setUserPermissionsStorage} from '@auth/_lib/utils/user-permissions';
import {usePathname} from 'next/navigation';
import {
	getUserFromStorage,
	setCurrentUserInStorage
} from '@users/_lib/utils/user-client-storage-management';
import {getAllUserPermissionNames} from '@users/_lib/utils/user-permissions';
import {redirectToAngularPage} from '@users/_lib/utils/user';
import {IUserMenuItem} from '@theme/_lib/model/header.interface';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {getUserMenuItems} from '@theme/_lib/utils/header';
import {getUserRoleType} from '@users/_lib/utils/user-type';

export const useHeaderUserMenu = ({
	user
}: {
	user?: IUserLoginData;
}): {
	userType: string;
	userMenuItems: IUserMenuItem[];
} => {
	const t = useTranslations('auth');
	const locale = useLocale();
	const {settings} = useWebsiteSettings();
	const {fetchUser} = useCurrentUser();
	const pathname = usePathname();
	const isAdminPath = pathname.includes('/admin');
	const {
		delegation_feature: delegationFeature = true,
		jobseeker_view_enabled: jobseekerViewEnabled = true
	} = settings || {};

	const {
		type,
		is_user_switched,
		completed,
		confirmation_date,
		delegatee,
		refreshToken,
		_id: userId
	} = (user as IAdminUserData & IJobseekerUserData) || {};

	const {delegated_users: delegationUsers} = getUserFromStorage()
		?.user as IAdminUserData;

	const isAdminType = type === USER_TYPE.ADMIN;

	const isJobseekerViewShown = !!(
		jobseekerViewEnabled &&
		!(
			type === USER_TYPE?.SYSTEM ||
			type === USER_TYPE?.AGENCY ||
			(type == USER_TYPE?.JOBSEEKER && !is_user_switched)
		)
	);
	const isProfileCompleted = !!(completed && confirmation_date);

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

		if (USER_TYPE.ADMIN === type) {
			setUserPermissionsStorage({
				permissions: getAllUserPermissionNames({
					roles: currentUser.roles as IRole[]
				})
			});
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
				delegatee
			} as IAdminUserData & IJobseekerUserData
		});

		await fetchUser();

		redirectToDefaultPage({userType: type});
	};
	// TODO : we should edit routes when refactor the pages
	const redirectToDefaultPage = ({userType}: {userType: string}) => {
		if (userType == USER_TYPE.ADMIN) {
			redirectToAngularPage({link: '/admin/dashboard'});
		} else if (userType == USER_TYPE.JOBSEEKER) {
			redirectToAngularPage({link: '/job-seeker/profile'});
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
	const delegateUser = async ({userId}: {userId: string}) => {
		await handleUserSwitchOrDelegation(() => delegateUserApi({userId}));
	};

	const switchUserApi = async () => {
		return await kbFetch<IUserSwitchApiResponse>(USER_APIS.SWITCH_USER, {
			method: 'POST'
		});
	};

	// Calls the API to delegate user context to another user
	const delegateUserApi = async ({userId}: {userId: string}) => {
		let body;
		if (userId != 'mainAccount') {
			body = JSON.stringify({delegation_user: userId});
		}

		return await kbFetch<IUserSwitchApiResponse>(USER_APIS.DELEGATE_USER, {
			method: 'POST',
			body
		});
	};

	const userMenuItems = getUserMenuItems({
		isJobseekerViewShown,
		delegationUsers,
		delegationFeature,
		isProfileCompleted,
		isAdminPath,
		userType: type,
		isDelegated: !!delegatee,
		refreshToken,
		userId,
		t,
		switchUser,
		delegateUser,
		redirectToDefaultPage
	});

	// sublabel not shown in jobseeker view
	const userType = isAdminType
		? getUserRoleType({
			roles: getUserFromStorage()?.user?.roles as IRole[],
			userType: type,
			t,
			locale
		})
		: '';

	return {
		userMenuItems,
		userType
	};
};

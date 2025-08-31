import {useLocale, useTranslations} from 'next-intl';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {
	IAdminUserData,
	IJobseekerUserData,
	IUserLoginData
} from '@users/_lib/models/user-data.interface';
import {getMainHeaderUserMenuItems} from '@theme/_lib/utils/header';
import {IUserMenuItem} from '@theme/_lib/model/header.interface';
import {isAdmin, isJobSeeker} from '@users/_lib/utils/user-type';
import {getUserRoles} from '@/app/[locale]/(users)/_lib/utils/user-roles';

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
		confirmation_date
	} = (user as IAdminUserData & IJobseekerUserData) || {};

	const isAdminUser = isAdmin({userType});
	const canSwitchUserAccountType =
		jobseekerViewEnabled &&
		(isAdminUser || (isJobSeeker({userType}) && is_user_switched));
	const isProfileCompleted = !!(completed && confirmation_date);

	const userMenuItems = getMainHeaderUserMenuItems({
		canSwitchUserAccountType,
		delegationUsersList,
		isDelegationFeatureEnabled,
		isProfileCompleted,
		userType,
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

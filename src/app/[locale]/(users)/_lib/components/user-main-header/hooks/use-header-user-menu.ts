import {useLocale, useTranslations} from 'next-intl';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {
	IAdminUserData,
	IDelegatedUsers,
	IJobseekerUserData
} from '@users/_lib/models/user-data.interface';
import {usePathname} from 'next/navigation';
import {getMainHeaderUserMenuItems} from '@theme/_lib/utils/header';
import {IUserMenuItem} from '@theme/_lib/model/header.interface';
import {isAdmin, isJobSeeker} from '@users/_lib/utils/user-type';
import {getUserRoles} from '@users/_lib/utils/user-roles';
import {useCurrentUser} from '@users/_lib/hooks/use-current-user';
import {useUserSwitching} from './use-user-switching';

/**
 * Custom hook to manage the user menu in the main header.
 *
 * This hook processes user data and application settings to generate a dynamic
 * user menu. It determines which menu items to display based on the user's role,
 * profile completion status, and system-wide feature flags. It also formats
 * the display of user roles for admin users.
 *
 * @returns {{ userMenuItems: IUserMenuItem[]; userRoles: string; }} An object containing the user menu items and formatted user roles.
 */
export const useHeaderUserMenu = (): {
	userRoles: string;
	userMenuItems: IUserMenuItem[];
} => {
	const t = useTranslations('auth');
	const locale = useLocale();
	const {settings} = useWebsiteSettings();
	const pathname = usePathname();
	const {
		delegation_feature: isDelegationFeatureEnabled = false,
		jobseeker_view_enabled: jobseekerViewEnabled = false
	} = settings || {};

	const {userLightData, userFullData} = useCurrentUser();
	const {
		roles,
		type: userType,
		delegated_users: delegationUsersList,
		is_user_switched,
		completed,
		confirmation_date,
		delegatee,
		_id: userId
	} = (userFullData as IAdminUserData & IJobseekerUserData) || {};

	const removeActingUserFromDelegationsUsersList = (): IDelegatedUsers[] => {
		if (!delegationUsersList) return [];

		return delegationUsersList.filter(({user}) => user._id !== userId);
	};

	const isAdminUser = isAdmin({userType});
	const canSwitchUserAccountType =
		jobseekerViewEnabled &&
		(isAdminUser || (isJobSeeker({userType}) && is_user_switched));
	const isProfileCompleted = !!(completed && confirmation_date);
	const isPublicPage = pathname.includes('/public');

	// Use consolidated switching hook for all user switching functionality
	const {toggleUserAccountType, delegateUser, redirectToDefaultPage} =
		useUserSwitching();

	// Build the user menu items for the header
	const userMenuItems = getMainHeaderUserMenuItems({
		canSwitchUserAccountType,
		delegationUsersList: removeActingUserFromDelegationsUsersList(),
		isDelegationFeatureEnabled,
		isProfileCompleted,
		isPublicPage,
		isDelegated: !!delegatee,
		userType,
		userLightData,
		redirectToDefaultPage,
		switchUser: toggleUserAccountType,
		delegateUser,
		t
	});

	// Format user roles for display (admin only)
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

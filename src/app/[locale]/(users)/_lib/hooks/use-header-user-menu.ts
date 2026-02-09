import {useLocale, useTranslations} from 'next-intl';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {IAdminUserData, IJobseekerUserData} from '@users/_lib/models/user-data.interface';
import {usePathname, useRouter} from 'next/navigation';
import {getMainHeaderUserMenuItems} from '@theme/_lib/utils/header';
import {IUserMenuItem} from '@theme/_lib/model/header.interface';
import {isAdmin} from '@users/_lib/utils/user-type';
import {getUserRoles} from '@users/_lib/utils/user-roles';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useAccountTypeSwitching} from '@users/_lib/hooks/use-account-type-switching';
import {useUserDelegation} from '@users/_lib/hooks/use-user-delegation';
import {isPublicRoute} from '@auth/_lib/utils/routes-management';
import {excludeLocaleFromPath} from '@core-adapter/_lib/utils/general';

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
	const tCore = useTranslations('core');
	const tUserSettings = useTranslations(); // General translator for account settings
	const locale = useLocale();
	const {settings} = useWebsiteSettings();
	const pathname = usePathname();
	const router = useRouter();
	const {
		delegation_feature: isDelegationFeatureEnabled = false,
		jobseeker_view_enabled: jobseekerViewEnabled = false
	} = settings || {};

	const {userFullData} = useCurrentUserContext();
	const {roles, type: userType} = (userFullData as IAdminUserData & IJobseekerUserData) || {};

	const isAdminUser = isAdmin({userType});
	const isPublicPage = isPublicRoute({
		pathname: excludeLocaleFromPath({pathname})
	});

	// Use account type switching hook for switching between admin/jobseeker views
	const {toggleUserAccountType} = useAccountTypeSwitching();

	// Use delegation hook for user delegation functionality
	const {delegateUser} = useUserDelegation();

	// Build the user menu items for the header
	const userMenuItems = userFullData
		? getMainHeaderUserMenuItems({
				userFullData,
				isPublicPage,
				isDelegationFeatureEnabled,
				jobseekerViewEnabled,
				t,
				tUserSettings,
				switchUser: toggleUserAccountType,
				delegateUser,
				router,
				websiteSettings: settings,
				locale
			})
		: [];

	// Format user roles for display (admin only)
	const userRoles = isAdminUser
		? getUserRoles({
				roles,
				userType,
				locale,
				t: tCore
			})
		: '';

	return {
		userMenuItems,
		userRoles
	};
};

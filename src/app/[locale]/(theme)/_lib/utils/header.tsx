import {IconCaretDown, IconEyeFilled, IconHome2, IconLogout2, IconSettings, IconUserFilled} from '@tabler/icons-react';
import {Text} from '@mantine/core';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbButton} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IGetUserMenuItems, IUserMenuItem} from '../model/header.interface';
import {IAdminUserData, IJobseekerUserData} from '@users/_lib/models/user-data.interface';
import {logout} from '@auth/_lib/utils/authorization-managment';
import {handleRouting, redirectToDefaultPage} from '@auth/_lib/utils/routes-management';
import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';
import {ACCOUNT_SETTINGS_ROUTES} from '@users/_lib/constants/routes.constants';
import {isAdmin, isJobSeeker} from '@users/_lib/utils/user-type';
import {DEFAULT_USER_HEADER_ICONS_STYLES} from '../constants/theme.constant';
import {getFirstVisibleAccountSettingsPath} from '@users/_lib/utils/account-settings/get-account-settings-tab';

/**
 * Filters out the current acting user from the list of delegation users.
 * @param delegationUsersList - The list of delegation users.
 * @param userId - The ID of the current user to be filtered out.
 * @returns A new list of delegation users without the current user.
 */
const filterDelegationUsers = (delegationUsersList: IAdminUserData['delegated_users'], userId: string) => {
	return delegationUsersList?.filter(({user}) => user._id !== userId) || [];
};

export const getHeaderLanguageSelectorSchema = ({
	t,
	openedMenu,
	currentLang
}: {
	t: ITranslateFunction;
	openedMenu: boolean;
	currentLang: {name: string};
}): IKbButton => {
	const color = openedMenu ? 'primary' : 'misc.2';
	const variant = openedMenu ? 'filled' : 'outline';
	const iconColor = openedMenu ? 'white' : 'misc.6';

	return {
		variant,
		color,
		size: 'md',
		rightSection: <IconCaretDown size="8" fill={iconColor} color={iconColor} />,
		children: (
			<Text pe="xs" c={iconColor}>
				{t(currentLang?.name)}
			</Text>
		)
	};
};

export const getAuthLinks = ({
	t
}: {
	t: ITranslateFunction;
}): {
	href: string;
	label: string;
	className: string;
}[] => [
	{
		href: ANGULAR_ROUTES.AUTH,
		label: t('sign_in'),
		className: 'btn login-btn'
	},
	{
		href: ANGULAR_ROUTES.SIGN_UP,
		label: t('register'),
		className: 'btn signup-btn'
	}
];

export const getMainHeaderUserMenuItems = ({
	userFullData,
	isPublicPage,
	isDelegationFeatureEnabled,
	jobseekerViewEnabled,
	t,
	tAll,
	switchUser: _switchUser,
	delegateUser,
	router,
	websiteSettings,
	locale
}: IGetUserMenuItems): IUserMenuItem[] => {
	const firstVisibleAccountSettingsPath = getFirstVisibleAccountSettingsPath(
		tAll || t,
		userFullData,
		websiteSettings,
		locale
	);
	const {
		type: userType,
		delegated_users: delegationUsersList,
		is_user_switched,
		completed,
		confirmation_date,
		delegatee,
		_id: userId
	} = userFullData as IAdminUserData & IJobseekerUserData;
	const isJobseeker = isJobSeeker({userType});
	const isAdminUser = isAdmin({userType});
	const canSwitchUserAccountType = !!(jobseekerViewEnabled && (isAdminUser || (isJobseeker && is_user_switched)));
	const isProfileCompleted = !!(completed && confirmation_date);
	const isDelegated = !!delegatee;

	// Filter out current user from delegations list
	const delegationUsers = filterDelegationUsers(delegationUsersList, userId);

	// Show delegation menu when:
	// 1. User is NOT a jobseeker (admin/employer users only)
	// 2. Either has available delegation users OR is currently delegated to another user
	// 3. Delegation feature is enabled
	// Note: If user is delegated, menu shows "back to my account" option even with no other delegations
	const showDelegationMenu = !isJobseeker && (!!delegationUsers?.length || isDelegated) && isDelegationFeatureEnabled;
	const showGoToSystem = isAdminUser && isPublicPage;
	const showSettings = (isJobseeker && isProfileCompleted) || isAdminUser;

	return [
		...(canSwitchUserAccountType
			? [
					{
						key: 'switchUser',
						label: isJobseeker ? t('switch_to_admin') : t('switch_to_jobseeker'),
						icon: <IconEyeFilled {...DEFAULT_USER_HEADER_ICONS_STYLES} />,
						onClick: () => {
							broadcast('delegation-change', {userId});
							delegateUser({});
						}
					}
				]
			: []),
		...(showDelegationMenu
			? [
					{
						key: 'delegations',
						label: t('users_delegations'),
						icon: <IconUserFilled {...DEFAULT_USER_HEADER_ICONS_STYLES} />,
						subItems: [
							...(isDelegated
								? [
										{
											key: 'mainAccount',
											label: t('back_to_my_account'),
											onClick: () => delegateUser({}),
											highlighted: true
										}
									]
								: []),
							...(delegationUsers?.map(({user: {_id, full_name}}) => ({
								key: _id,
								label: full_name,
								onClick: () => {
									broadcast('delegation-change', {userId});
									delegateUser({});
								}
							})) ?? [])
						]
					}
				]
			: []),
		...(showGoToSystem
			? [
					{
						key: 'toSystem',
						label: t('to_the_system'),
						icon: <IconHome2 {...DEFAULT_USER_HEADER_ICONS_STYLES} />,
						onClick: () =>
							redirectToDefaultPage({
								userType,
								router,
								withLocale: false
							})
					}
				]
			: []),
		...(isJobseeker
			? [
					{
						key: 'profile',
						label: t('profile'),
						icon: <IconUserFilled {...DEFAULT_USER_HEADER_ICONS_STYLES} />,
						onClick: () => {
							redirectToDefaultPage({
								userType: USER_TYPE.JOBSEEKER,
								router,
								withLocale: false
							});
						}
					}
				]
			: []),
		...(showSettings
			? [
					{
						key: 'settings',
						label: t('settings'),
						icon: <IconSettings {...DEFAULT_USER_HEADER_ICONS_STYLES} />,
						onClick() {
							if (firstVisibleAccountSettingsPath) {
								router.push(firstVisibleAccountSettingsPath);
							} else {
								handleRouting({
									targetUrl: ACCOUNT_SETTINGS_ROUTES.ACCOUNT_SETTINGS,
									router,
									withLocale: false
								});
							}
						}
					}
				]
			: []),
		{
			key: 'signOut',
			label: t('sign_out'),
			icon: <IconLogout2 {...DEFAULT_USER_HEADER_ICONS_STYLES} />,
			onClick: () => logout()
		}
	];
};

// === MENU ITEM UTILITIES ===

/**
 * Handles menu item click - executes action and closes menu
 * @param action - The action function to execute
 * @param onClose - Function to close the menu/drawer
 */
export const handleMenuItemClick = (action?: () => void, onClose?: () => void): void => {
	if (action) {
		action();
	}
	if (onClose) {
		onClose();
	}
};

function broadcast(_event: string, _payload: {userId: string}): void {
	// no-op placeholder to keep existing API shape without causing runtime errors
}

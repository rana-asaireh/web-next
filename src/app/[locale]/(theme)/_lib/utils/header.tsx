import {
	IconCaretDown,
	IconEyeFilled,
	IconHome2,
	IconLogout2,
	IconSettings,
	IconUserFilled
} from '@tabler/icons-react';
import {Text} from '@mantine/core';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbButton} from '@bloovo/web-core/ui';
import {ROUTES} from '@auth/_lib/constants/constants';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IGetUserMenuItems, IUserMenuItem} from '../model/header.interface';
import {
	IAdminUserData,
	IJobseekerUserData
} from '@users/_lib/models/user-data.interface';
import {logout} from '@auth/_lib/utils/authorization-managment';
import {
	handleRouting,
	redirectToDefaultPage
} from '@auth/_lib/utils/routes-management';
import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {isAdmin, isJobSeeker} from '@users/_lib/utils/user-type';
import {DEFAULT_USER_HEADER_ICONS_STYLES} from '../constants/theme.constant';

/**
 * Filters out the current acting user from the list of delegation users.
 * @param delegationUsersList - The list of delegation users.
 * @param userId - The ID of the current user to be filtered out.
 * @returns A new list of delegation users without the current user.
 */
const filterDelegationUsers = (
	delegationUsersList: IAdminUserData['delegated_users'],
	userId: string
) => {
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
		rightSection: (
			<IconCaretDown size="8" fill={iconColor} color={iconColor} />
		),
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
		href: getRouteWithLocale({route: ROUTES.LOGIN}),
		label: t('sign_in'),
		className: 'btn login-btn'
	},
	{
		href: getRouteWithLocale({route: ROUTES.SIGN_UP}),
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
	switchUser,
	delegateUser,
	router
}: IGetUserMenuItems): IUserMenuItem[] => {
	const {
		type: userType,
		delegated_users: delegationUsersList,
		is_user_switched,
		completed,
		confirmation_date,
		delegatee,
		_id: userId,
		refreshToken,
		accessToken
	} = userFullData as IAdminUserData & IJobseekerUserData;

	const isJobseeker = isJobSeeker({userType});
	const isAdminUser = isAdmin({userType});
	const canSwitchUserAccountType = !!(
		jobseekerViewEnabled &&
		(isAdminUser || (isJobseeker && is_user_switched))
	);
	const isProfileCompleted = !!(completed && confirmation_date);
	const isDelegated = !!delegatee;

	// Filter out current user from delegations list
	const delegationUsers = filterDelegationUsers(delegationUsersList, userId);

	const showDelegationMenu =
		!isJobseeker && !!delegationUsers?.length && isDelegationFeatureEnabled;

	const showGoToSystem =
		((isJobseeker && isProfileCompleted) || isAdminUser) && isPublicPage;
	const showSettings = (isJobseeker && isProfileCompleted) || isAdminUser;

	return [
		...(canSwitchUserAccountType
			? [
				{
					key: 'switchUser',
					label: isJobseeker
						? t('switch_to_admin')
						: t('switch_to_jobseeker'),
					icon: (
						<IconEyeFilled
							{...DEFAULT_USER_HEADER_ICONS_STYLES}
						/>
					),
					onClick: switchUser
				}
			]
			: []),
		...(showDelegationMenu
			? [
				{
					key: 'delegations',
					label: t('users_delegations'),
					icon: (
						<IconUserFilled
							{...DEFAULT_USER_HEADER_ICONS_STYLES}
						/>
					),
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
						...(delegationUsers?.map(
							({user: {_id, full_name}}) => ({
								key: _id,
								label: full_name,
								onClick: () => delegateUser({userId: _id})
							})
						) ?? [])
					]
				}
			]
			: []),
		...(showGoToSystem
			? [
				{
					key: 'toSystem',
					label: t('to_the_system'),
					icon: (
						<IconHome2 {...DEFAULT_USER_HEADER_ICONS_STYLES} />
					),
					onClick: () =>
						redirectToDefaultPage({
							userType,
							router
						})
				}
			]
			: []),
		...(isJobseeker
			? [
				{
					key: 'profile',
					label: t('profile'),
					icon: (
						<IconUserFilled
							{...DEFAULT_USER_HEADER_ICONS_STYLES}
						/>
					),
					onClick: () => {
						redirectToDefaultPage({
							userType: USER_TYPE.JOBSEEKER,
							router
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
					icon: (
						<IconSettings
							{...DEFAULT_USER_HEADER_ICONS_STYLES}
						/>
					),
					onClick() {
						handleRouting({
							targetUrl: ANGULAR_ROUTES.CHANGE_PASSWORD,
							router
						});
					}
				}
			]
			: []),
		{
			key: 'signOut',
			label: t('sign_out'),
			icon: <IconLogout2 {...DEFAULT_USER_HEADER_ICONS_STYLES} />,
			onClick: () => logout({userId, refreshToken, accessToken, router})
		}
	];
};

// === MENU ITEM UTILITIES ===

/**
 * Handles menu item click - executes action and closes menu
 * @param action - The action function to execute
 * @param onClose - Function to close the menu/drawer
 */
export const handleMenuItemClick = (
	action?: () => void,
	onClose?: () => void
): void => {
	if (action) {
		action();
	}
	if (onClose) {
		onClose();
	}
};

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
import {logout} from '@auth/_lib/utils/authorization-managment';
import {redirectToAngularPage} from '@users/_lib/utils/user';
import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {isAdmin, isJobSeeker} from '@users/_lib/utils/user-type';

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
	canSwitchUserAccountType,
	delegationUsersList,
	isDelegationFeatureEnabled,
	isProfileCompleted,
	userType,
	isDelegated,
	userLightData,
	isPublicPage,
	t,
	switchUser,
	delegateUser,
	redirectToDefaultPage
}: IGetUserMenuItems): IUserMenuItem[] => {
	const isJobseeker = isJobSeeker({userType});
	const {
		_id: userId = '',
		refreshToken = '',
		accessToken = ''
	} = userLightData || {};

	return [
		{
			key: 'switchUser',
			label: isJobseeker
				? t('switch_to_admin')
				: t('switch_to_jobseeker'),
			icon: <IconEyeFilled size={18} />,
			show: canSwitchUserAccountType,
			onClick: switchUser
		},
		{
			key: 'delegations',
			label: t('users_delegations'),
			icon: <IconUserFilled size={18} />,
			show: !!(
				!isJobseeker &&
				!!delegationUsersList?.length &&
				isDelegationFeatureEnabled
			),
			subItems: [
				...(isDelegated
					? [
						{
							key: 'mainAccount',
							label: t('back_to_my_account'),
							onClick: () => delegateUser({})
						}
					]
					: []),
				...(delegationUsersList?.map(({user: {_id, full_name}}) => ({
					key: _id,
					label: full_name,
					onClick: () => delegateUser({userId: _id})
				})) ?? [])
			]
		},
		{
			key: 'toSystem',
			label: t('to_the_system'),
			icon: <IconHome2 size={18} />,
			show: !isJobseeker && isPublicPage && isAdmin({userType}),
			onClick: () => redirectToDefaultPage({userType: USER_TYPE.ADMIN})
		},
		{
			key: 'profile',
			label: t('profile'),
			icon: <IconUserFilled size={18} />,
			show: isJobseeker,
			onClick: () => {
				redirectToDefaultPage({userType: USER_TYPE.JOBSEEKER});
			}
		},
		{
			key: 'settings',
			label: t('settings'),
			icon: <IconSettings size={18} />,
			show: !isJobseeker || !!isProfileCompleted,
			onClick() {
				redirectToAngularPage({link: ANGULAR_ROUTES.CHANGE_PASSWORD});
			}
		},
		{
			key: 'signOut',
			label: t('sign_out'),
			icon: <IconLogout2 size={18} />,
			show: true,
			onClick: () => logout({userId, refreshToken, accessToken})
		}
	];
};

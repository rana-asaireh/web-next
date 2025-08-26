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
import {IKbButton, ITranslations} from '@bloovo/web-core/ui';
import {ROUTES} from '@auth/_lib/constants/constants';
import {getRouteWithLocale} from './general';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IRole} from '@users/_lib/models/user-data.interface';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IGetUserMenuItems, IUserMenuItem} from '../model/header.interface';
import {logout} from '@auth/_lib/utils/authorization-managment';

export const getHeaderLanguageSelectorSchema = ({
	t,
	openedMenu,
	currentLang
}: {
	t: ITranslateFunction;
	openedMenu: boolean;
	currentLang: {name: string};
}): IKbButton => {
	return {
		variant: openedMenu ? 'filled' : 'outline',
		size: 'md',
		color: openedMenu ? 'primary' : 'misc.2',
		rightSection: (
			<IconCaretDown
				size="8"
				fill={openedMenu ? 'white' : 'misc.6'}
				color={openedMenu ? 'white' : 'misc.6'}
			/>
		),
		children: (
			<Text pe="xs" c={openedMenu ? 'white' : 'misc.6'}>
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

export const getUserRoleType = ({
	roles,
	userType,
	locale,
	t
}: {
	roles?: {name: string; translations: ITranslations}[] | IRole[];
	userType?: string;
	locale: string;
	t: ITranslateFunction;
}): string => {
	return roles?.length
		? (roles as IRole[])
			.map((role: IRole) =>
				getFieldTranslation({locale, field: role})
			)
			.join(', ')
		: t(userType?.toLowerCase() || '');
};

export const getUserMenuItems = ({
	isJobseekerViewShown,
	userDelegations,
	delegationFeature,
	isProfileCompleted,
	userType,
	t
}: IGetUserMenuItems): IUserMenuItem[] => {
	const isJobseeker = userType === USER_TYPE?.JOBSEEKER;

	return [
		{
			key: 'switchUser',
			label: isJobseeker
				? t('switch_to_admin')
				: t('switch_to_jobseeker'),
			icon: <IconEyeFilled size={18} />,
			show: isJobseekerViewShown,
			onClick: () => {
				alert('Switch User Clicked');
			}
		},
		{
			key: 'delegations',
			label: t('users_delegations'),
			icon: <IconUserFilled size={18} />,
			show: !!(
				!isJobseeker &&
				!!userDelegations?.length &&
				delegationFeature
			),
			subItems: userDelegations?.map((delegation) => ({
				key: delegation.user._id,
				label: delegation.user?.full_name,
				onClick: () => {
					alert('Delegation Clicked');
				}
			}))
		},
		{
			key: 'toSystem',
			label: t('to_the_system'),
			icon: <IconHome2 size={18} />,
			show: !isJobseeker && userType !== USER_TYPE?.ADMIN,
			onClick: () => {
				alert('To System Clicked');
			}
		},
		{
			key: 'profile',
			label: t('profile'),
			icon: <IconUserFilled size={18} />,
			show: isJobseeker,
			onClick: () => {
				alert('Profile Clicked');
			}
		},
		{
			key: 'settings',
			label: t('settings'),
			icon: <IconSettings size={18} />,
			show: !isJobseeker || !!isProfileCompleted,
			onClick() {
				alert('Settings Clicked');
			}
		},
		{
			key: 'signOut',
			label: t('sign_out'),
			icon: <IconLogout2 size={18} />,
			show: true,
			onClick: logout
		}
	];
};

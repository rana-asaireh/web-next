import {IconCaretDown} from '@tabler/icons-react';
import {Text} from '@mantine/core';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbButton, ITranslations} from '@bloovo/web-core/ui';
import {ROUTES} from '@auth/_lib/constants/constants';
import {getRouteWithLocale} from './general';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {Role} from '@users/_lib/models/user-data.interface';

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
	roles?: {name: string; translations: ITranslations}[] | Role[];
	userType?: string;
	locale: string;
	t: ITranslateFunction;
}): string => {
	return roles?.length
		? (roles as Role[])
			.map((role: Role) => getFieldTranslation({locale, field: role}))
			.join(', ')
		: t(userType?.toLowerCase() || '');
};

import {Icon, IconHome, IconLogout, IconProps} from '@tabler/icons-react';
import {logout} from '@auth/_lib/utils/authorization-managment';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ROUTES} from '@auth/_lib/constants/constants';
import {LANGUAGES} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbButton} from '@bloovo/web-core/ui';

export const getIcons = ({
	router
}: {
	router: AppRouterInstance;
}): {
	icon: React.ForwardRefExoticComponent<
		IconProps & React.RefAttributes<Icon>
	>;
	action?: () => void;
	text: string;
}[] => {
	return [
		{
			icon: IconHome,
			text: 'to_the_system',
			action: () => router.push(ROUTES.LOGIN)
		},

		{
			icon: IconLogout,
			text: 'logout',
			action: () => logout()
		}
	];
};

export const getSystemLanguages = ({
	t
}: {
	t: ITranslateFunction;
}): {label: string; value: string}[] =>
	Object.values(LANGUAGES)?.map(({abbreviation, name}) => {
		return {
			label: t(`auth.${name}`),
			value: abbreviation
		};
	});

export const getCloseButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbButton => {
	return {
		fullWidth: false,
		radius: 'xl',
		size: 'lg',
		variant: 'filled',
		color: LAYOUT_COLORS.MENU,
		children: <Text c="black">{t('auth.close')}</Text>
	};
};

export const getButtonSchema = ({label}: {label: string}): IKbButton => {
	return {
		fullWidth: false,
		radius: 'xl',
		size: 'lg',
		height: 49,
		children: (
			<Text px="sm" fz="16" fw="bold">
				{label}
			</Text>
		)
	};
};

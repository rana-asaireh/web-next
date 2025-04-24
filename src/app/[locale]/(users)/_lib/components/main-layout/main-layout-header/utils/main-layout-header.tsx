import {Icon, IconHome, IconLogout, IconProps} from '@tabler/icons-react';
import {logout} from '@auth/_lib/utils/authorization-managment';
import {LANGUAGES} from '@core/constants/general';
import {ITranslateFunction} from '@core/models/translation.interface';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/constant';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {ISwitchUserLandingPageButtonSchema} from '@/app/[locale]/(users)/_lib/models/main-layout-header.interface';
import {Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {ROUTES} from '@auth/_lib/constants/constants';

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
}): IJbButton => {
	return {
		fullWidth: false,
		radius: 'xl',
		size: 'lg',
		variant: 'filled',
		color: LAYOUT_COLORS.MENU,
		children: <Text c="black">{t('auth.close')}</Text>
	};
};

export const getSwitchUserLandingPageButtonSchema = ({
	t,
	router,
	pathname
}: {
	t: ITranslateFunction;
	router: AppRouterInstance;
	pathname: string;
}): ISwitchUserLandingPageButtonSchema => {
	switch (pathname) {
		case PUBLIC_ROUTES.JOBSEEKER: {
			return {
				label: t('auth.for_employers'),
				onClick: () => router.push('/')
			};
		}
		default: {
			return {
				label: t('auth.for_jobseeker'),
				onClick: () => router.push(PUBLIC_ROUTES.JOBSEEKER)
			};
		}
	}
};

export const getButtonSchema = ({label}: {label: string}): IJbButton => {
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

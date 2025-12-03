'use client';

import {MantineProvider, createTheme, mergeThemeOverrides} from '@mantine/core';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {theme} from '@bloovo/web-core/theme';
import {mantineCustomTheme} from '@theme/_lib/utils/mantine-adapter';
import {ReactNode, useEffect, useMemo} from 'react';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {useRouter} from 'next/navigation';
import {getSystemThemeColor} from '@theme/_lib/utils/theme';
import {ROUTES} from '@auth/_lib/constants/routes.constants';
import {UserProvider} from '@/providers/current-user-provider';
import {setLocalStorage} from '@bloovo/web-core/utils';
import {useLocale} from 'next-intl';
import {useIPInfo} from '@settings/_lib/hooks/use-ip-info';

/**
 * SettingsProvider component that wraps the application and provides Mantine theme
 */
export const SettingsProvider = ({
	children
}: {
	children: ReactNode;
}): ReactNode => {
	const router = useRouter();
	const locale = useLocale();

	const {settings, isLoadingSettings, settingsError} = useWebsiteSettings();
	useIPInfo({settings});

	// Redirect to 404 if settings are not available
	useEffect(() => {
		if (!settings && settingsError && !isLoadingSettings) {
			router.replace(getRouteWithLocale({route: ROUTES.NOT_FOUND}));
		}
	}, [settings, settingsError, isLoadingSettings]);

	const mergedTheme = useMemo(() => {
		if (settings) {
			const customTheme = createTheme({
				...mantineCustomTheme,
				colors: {
					...getSystemThemeColor({settings})
				},
				primaryColor: 'primary'
			});

			// merge the custom theme with the color theme based on settings website
			return mergeThemeOverrides(theme, customTheme);
		}
	}, [settings]);

	// Store the selected language in local storage
	setLocalStorage({
		name: 'language',
		value: locale,
		withStringify: false
	});

	return (
		<MantineProvider theme={mergedTheme} forceColorScheme="light">
			<UserProvider isLoadingSettings={isLoadingSettings}>
				{children}
			</UserProvider>
		</MantineProvider>
	);
};

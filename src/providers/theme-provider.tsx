'use client';

import {MantineProvider, createTheme, mergeThemeOverrides} from '@mantine/core';
import {useWebsiteSettings} from '@/app/[locale]/settings/_lib/hooks/use-website-settings';
import {theme} from '@bloovo/web-core/theme';
import {mantineCustomTheme} from '@theme/_lib/utils/mantine-adapter';
import {ReactNode, useEffect, useMemo} from 'react';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {useRouter} from 'next/navigation';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/constant';
import {getSystemThemeColor} from '@theme/_lib/utils/theme';

/**
 * ThemeProvider component that wraps the application and provides Mantine theme
 */
export const ThemeProvider = ({children}: {children: ReactNode}): ReactNode => {
	const router = useRouter();
	const {settings, isLoadingSettings, settingsError} = useWebsiteSettings();

	// Redirect to 404 if settings are not available
	useEffect(() => {
		if (!settings && settingsError && !isLoadingSettings) {
			router.replace(
				getRouteWithLocale({route: PUBLIC_ROUTES.NOT_FOUND})
			);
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

	return (
		<MantineProvider theme={mergedTheme} forceColorScheme="light">
			{!isLoadingSettings && children}
		</MantineProvider>
	);
};

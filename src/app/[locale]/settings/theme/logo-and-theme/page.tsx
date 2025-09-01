'use client';

import React, {ReactNode} from 'react';
import {Box, LoadingOverlay} from '@mantine/core';
import LogoAndThemeForm from '@settings/_lib/components/theme-settings/logo-and-theme-form';
import {useLogoAndTheme} from '@settings/_lib/hooks/use-logo-and-theme';
import KbLanguagesTabs from '@settings/_lib/components/kb-languages-tabs/kb-languages-tabs';
import LogoAndThemeFormLoading from '@settings/_lib/components/theme-settings/logo-and-theme-form-loading';

const LogoAndThemePage = (): ReactNode => {
	const {
		settings,
		isSubmitting,
		selectedLanguage,
		updateTheme,
		handleLanguageChange
	} = useLogoAndTheme();

	if (!settings) {
		return <LogoAndThemeFormLoading />;
	}

	return (
		<>
			<LoadingOverlay visible={isSubmitting} />
			<KbLanguagesTabs onLanguageChange={handleLanguageChange} />
			<Box mt="md">
				{/* TODO: we should prevent from updating if he dosnt have role 'USER_PERMISSIONS.THEME_SETTINGS_UPDATE' */}
				<LogoAndThemeForm
					websiteSettings={settings}
					onSubmit={updateTheme}
					isSubmitting={isSubmitting}
					canUpdate={true}
					selectedLanguage={selectedLanguage}
				/>
			</Box>
		</>
	);
};

export default LogoAndThemePage;

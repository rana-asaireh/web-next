'use client';

import React, {ReactNode} from 'react';
import {Box} from '@mantine/core';
import {useLogoAndTheme} from '@settings/_lib/hooks/use-logo-and-theme';
import LanguagesTabs from '@settings/_lib/components/languages-tabs/languages-tabs';
import LogoAndThemeFormLoading from '@settings/_lib/components/branding-theme-settings/logo-and-theme-form-loading';
import LogoAndThemeForm from '@settings/_lib/components/branding-theme-settings/logo-and-theme-form';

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
			<LanguagesTabs onLanguageChange={handleLanguageChange} />
			<Box mt="md">
				<LogoAndThemeForm
					websiteSettings={settings}
					onSubmit={updateTheme}
					isSubmitting={isSubmitting}
					selectedLanguage={selectedLanguage}
				/>
			</Box>
		</>
	);
};

export default LogoAndThemePage;

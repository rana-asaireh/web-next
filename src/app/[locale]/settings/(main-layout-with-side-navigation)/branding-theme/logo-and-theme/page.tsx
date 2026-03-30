'use client';

import React, {ReactNode} from 'react';
import {Box, Flex, Text} from '@mantine/core';
import LogoAndThemeFormLoading from '@settings/_lib/components/branding-theme-settings/logo-and-theme-form-loading';
import {KbBlockquoteMessage, KbButton} from '@bloovo/web-core/ui';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {KbProtected} from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {BRANDING_THEME_PERMISSIONS} from '@settings/_lib/permissions/settings.branding-theme.permissions';
import {useLogoAndTheme} from '@settings/_lib/hooks/use-logo-and-theme';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const LogoAndThemePage = (): ReactNode => {
	const {
		isLoadingSettings,
		isSubmitting,
		isUploading,
		methods,
		defaultLanguage,
		updateTheme,
		onFormSubmitError,
		getLanguageTabs,
		error
	} = useLogoAndTheme();
	const errorMessage = error?.errors[0]?.error?.message;
	const t = useTranslations();
	if (isLoadingSettings) {
		return <LogoAndThemeFormLoading />;
	}
	const defaultLangAbbr = defaultLanguage?.abbreviation;
	const tabs = getLanguageTabs();

	return (
		<>
			<FormProvider {...methods}>
				<form
					onSubmit={methods.handleSubmit(
						(data) => updateTheme({data}),
						(error) => onFormSubmitError({error})
					)}
				>
					<KbTabs key={defaultLangAbbr} activeTab={defaultLangAbbr} tabs={tabs} />
					{errorMessage && (
						<Box mt={'md'}>
							<KbBlockquoteMessage>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>{errorMessage}</Text>
							</KbBlockquoteMessage>
						</Box>
					)}
					<KbProtected {...BRANDING_THEME_PERMISSIONS.canUpdateBrandingThemeForm()}>
						<Flex mt="xl" justify="flex-end">
							<KbButton
								schema={{
									type: 'submit',
									label: t('branding_theme_settings.update'),
									loading: isSubmitting,
									disabled: isSubmitting || isUploading,
									size: 'lg',
									fullWidth: false
								}}
							/>
						</Flex>
					</KbProtected>
				</form>
			</FormProvider>
		</>
	);
};

export default LogoAndThemePage;

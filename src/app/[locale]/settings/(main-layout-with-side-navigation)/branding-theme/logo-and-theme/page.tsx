'use client';

import React, {ReactNode} from 'react';
import {Flex} from '@mantine/core';
import LogoAndThemeFormLoading from '@settings/_lib/components/branding-theme-settings/logo-and-theme-form-loading';
import {KbButton, KbImage} from '@bloovo/web-core/ui';
import KbTabs from '@core-adapter/_lib/components/kb-tabs/kb-tabs';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {KbProtected} from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {BRANDING_THEME_PERMISSIONS} from '@settings/_lib/permissions/settings.branding-theme.permissions';
import {useLogoAndTheme} from '@settings/_lib/hooks/use-logo-and-theme';
import Image from 'next/image';

const LogoAndThemePage = (): ReactNode => {
	const {
		isLoadingSettings,
		isSubmitting,
		methods,
		defaultLanguage,
		updateTheme,
		onFormSubmitError,
		getLanguageTabs
	} = useLogoAndTheme();
	const t = useTranslations();
	if (isLoadingSettings) {
		return <LogoAndThemeFormLoading />;
	}
	const defaultLangAbbr = defaultLanguage?.abbreviation;
	const tabs = getLanguageTabs();

	return (
		<>
			unoptimized Image tag from next/image test v2
			<Image
				src={`https://oci-staging.hyrddsa.com/api/files?fileKey=2024807_685643_images.png`}
				width={96}
				height={96}
				alt="test-image"
				unoptimized
			/>
			kbImage core
			<KbImage
				schema={{
					src: `https://oci-staging.hyrddsa.com/api/files?fileKey=2024807_685643_images.png`,
					width: 96,
					height: 96,
					alt: 'test-kbImage core'
				}}
			/>
			<FormProvider {...methods}>
				<form
					onSubmit={methods.handleSubmit(
						(data) => updateTheme({data}),
						(error) => onFormSubmitError({error})
					)}
				>
					<KbTabs
						key={defaultLangAbbr}
						activeTab={defaultLangAbbr}
						tabs={tabs}
					/>
					<KbProtected
						{...BRANDING_THEME_PERMISSIONS.canUpdateBrandingThemeForm()}
					>
						<Flex mt="xl" justify="flex-end">
							<KbButton
								schema={{
									type: 'submit',
									label: t('branding_theme_settings.update'),
									loading: isSubmitting,
									disabled: isSubmitting,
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

'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Flex, Grid, GridCol, SimpleGrid} from '@mantine/core';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {ILogoAndThemeFormProps} from '@settings/_lib/models/branding-theme';
import {useLogoAndThemeForm} from '@settings/_lib/hooks/use-logo-and-theme-form';
import {THEME_COLOR_SETTINGS} from '@settings/_lib/constants/theme-settings';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {BRANDING_THEME_PERMISSIONS} from '@settings/_lib/permissions/branding-theme.permissions';
import BrandingThemeColorBox from './branding-theme-color-box';

const LogoAndThemeForm: React.FC<ILogoAndThemeFormProps> = ({
	isSubmitting,
	selectedLanguage,
	onSubmit
}) => {
	const {
		methods,
		inputSchema,
		isDefaultLanguage,
		t,
		handleFormSubmit,
		shouldRenderFavicon
	} = useLogoAndThemeForm({selectedLanguage, onSubmit});

	return (
		<FormProvider {...methods}>
			<form
				onSubmit={methods.handleSubmit((data) =>
					handleFormSubmit({data})
				)}
			>
				<Grid>
					{inputSchema.map((schema) => {
						if (shouldRenderFavicon({name: schema.name})) {
							return null;
						}

						return (
							<GridCol
								span={{md: isDefaultLanguage ? 6 : 12}}
								key={schema.name}
								h="250px"
							>
								<KbInputsRenderer inputSchema={schema} />
							</GridCol>
						);
					})}

					{isDefaultLanguage && (
						<GridCol span={12}>
							<SimpleGrid cols={{lg: 2}}>
								{THEME_COLOR_SETTINGS.map(
									({name, titleKey, descriptionKey}) => (
										<BrandingThemeColorBox
											key={name}
											title={t(titleKey)}
											description={t(descriptionKey)}
											name={name}
										/>
									)
								)}
							</SimpleGrid>
						</GridCol>
					)}
				</Grid>

				<KbProtected
					requiredPermissions={
						BRANDING_THEME_PERMISSIONS.canUpdateBrandingThemeForm()
							.requiredPermissions
					}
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
	);
};

export default LogoAndThemeForm;

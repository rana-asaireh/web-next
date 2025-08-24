'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Flex, Grid, GridCol, SimpleGrid} from '@mantine/core';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {
	ILogoAndThemeFormProps,
	ILogoAndThemeFormValues
} from '@settings/_lib/models/theme';
import {useLogoAndThemeForm} from '@settings/_lib/hooks/use-logo-and-theme-form';
import ThemeColorBox from '@settings/_lib/components/theme-settings/theme-color-box';
import {THEME_COLOR_SETTINGS} from '@settings/_lib/constants/theme-settings';

const LogoAndThemeForm: React.FC<ILogoAndThemeFormProps> = ({
	websiteSettings,
	isSubmitting,
	canUpdate,
	selectedLanguage,
	onSubmit
}) => {
	const {
		methods,
		inputSchema,
		isDefaultLanguage,
		t,
		prepareLogoData,
		setDefaultLanguageLogoError
	} = useLogoAndThemeForm({websiteSettings, selectedLanguage});

	const handleFormSubmit = ({data}: {data: ILogoAndThemeFormValues}) => {
		const logo = prepareLogoData();
		const hasError = setDefaultLanguageLogoError();
		if (hasError) {
			return;
		}
		const payload = {...data, logo};
		onSubmit({data: payload});
	};

	return (
		<FormProvider {...methods}>
			<form
				onSubmit={methods.handleSubmit((data) =>
					handleFormSubmit({data})
				)}
			>
				<Grid>
					{inputSchema.map((schema) => {
						const isFaviconAndNotDefault =
							schema.name === 'favicon' && !isDefaultLanguage;
						if (isFaviconAndNotDefault) {
							return null;
						}

						return (
							<GridCol
								span={{md: isDefaultLanguage ? 6 : 12}}
								key={schema.name}
								className="mb-4"
							>
								<KbInputsRenderer inputSchema={schema} />
							</GridCol>
						);
					})}

					{isDefaultLanguage && (
						<GridCol span={12}>
							<SimpleGrid cols={{lg: 2}} mt="md">
								{THEME_COLOR_SETTINGS.map(
									({name, titleKey, descriptionKey}) => (
										<ThemeColorBox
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

				{canUpdate && (
					<Flex mt="xl" justify="flex-end">
						<KbButton
							schema={{
								type: 'submit',
								label: t('theme_settings.update'),
								loading: isSubmitting,
								disabled: isSubmitting || !canUpdate,
								size: 'lg',
								fullWidth: false
							}}
						/>
					</Flex>
				)}
			</form>
		</FormProvider>
	);
};

export default LogoAndThemeForm;

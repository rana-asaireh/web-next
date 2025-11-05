import React from 'react';
import {FormProvider} from 'react-hook-form';
import {useWebsiteSocialMedia} from '@settings/_lib/hooks/use-website-social-media';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {Flex, Grid, GridCol} from '@mantine/core';
import {BRANDING_THEME_PERMISSIONS} from '@settings/_lib/permissions/settings.branding-theme.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useTranslations} from 'next-intl';

const WebsiteSocialMediaForm = (): React.ReactElement => {
	const {methods, websiteSocialMediaSchema, onSubmit, isSubmitting} =
		useWebsiteSocialMedia();
	const t = useTranslations('branding_theme_settings');

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<Grid>
					{websiteSocialMediaSchema?.map(
						({component: Component, columnsSpan, ...schema}) => (
							<GridCol key={schema.name} span={12}>
								<GridCol key={schema.name} span={columnsSpan}>
									{Component ? (
										<Component schema={schema}></Component>
									) : (
										<KbInputsRenderer
											inputSchema={schema}
										/>
									)}
								</GridCol>
							</GridCol>
						)
					)}
				</Grid>
				<KbProtected
					{...BRANDING_THEME_PERMISSIONS.canUpdateBrandingThemeForm()}
				>
					<Flex justify="end" mt="md">
						<KbButton
							schema={{
								type: 'submit',
								label: t('update'),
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

export default WebsiteSocialMediaForm;

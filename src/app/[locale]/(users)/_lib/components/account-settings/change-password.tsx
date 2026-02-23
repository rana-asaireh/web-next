'use client';

import React from 'react';
import {Grid, GridCol, Stack, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {handleFormErrors} from '@bloovo/web-core/error';
import {InputSchema, KbInputsRenderer, KbBlockquoteMessage, KbButton} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {KbFormButtonWrapper} from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {useChangePasswordForm} from '@users/_lib/hooks/account-settings/use-change-password-form';
import {getChangePasswordSchema} from '@users/_lib/utils/account-settings/change-password-schema';
import {IChangePasswordFormPayload} from '@users/_lib/models/account-settings.interface';

export const ChangePassword = (): React.ReactNode => {
	const t = useTranslations();
	const tAuth = useTranslations('auth');
	const tValidation = useTranslations('validation');
	const changePasswordSchema = getChangePasswordSchema({t: tAuth, tValidation});
	const methods = useZodForm<IChangePasswordFormPayload>({
		inputSchema: changePasswordSchema,
		validateDependencyFields: true
	});
	const {changePassword, loading, error} = useChangePasswordForm({methods, t});
	const onSubmit = async (payload: IChangePasswordFormPayload): Promise<void> => {
		await changePassword({payload});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<Grid>
					<GridCol span={{lg: 4, md: 6, sm: 6}}>
						<Stack gap="md">
							{changePasswordSchema.map((inputSchema: InputSchema) => (
								<KbInputsRenderer inputSchema={inputSchema} key={inputSchema.name} />
							))}
							{error?.message && (
								<KbBlockquoteMessage>
									<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error.message}</Text>
								</KbBlockquoteMessage>
							)}
							<KbFormButtonWrapper>
								<KbButton
									schema={{
										label: t('user_settings.change_password'),
										type: 'submit',
										size: 'lg',
										fullWidth: false,
										loading,
										disabled: loading
									}}
								/>
							</KbFormButtonWrapper>
						</Stack>
					</GridCol>
				</Grid>
			</form>
		</FormProvider>
	);
};

export default ChangePassword;

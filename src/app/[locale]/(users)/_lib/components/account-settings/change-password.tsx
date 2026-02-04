'use client';

import React from 'react';
import {Box, Stack, Text} from '@mantine/core';
import {FieldValues, FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {handleFormErrors} from '@bloovo/web-core/error';
import {InputSchema, KbInputsRenderer, KbBlockquoteMessage, KbButton} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useChangePasswordForm} from '@users/_lib/hooks/account-settings/use-change-password-form';
import {getChangePasswordSchema} from '@users/_lib/utils/account-settings/change-password-schema';

export const ChangePassword = (): React.ReactNode => {
	const t = useTranslations();
	const tAuth = useTranslations('auth');
	const tValidation = useTranslations('validation');
	const changePasswordSchema = getChangePasswordSchema({t: tAuth, tValidation});
	const methods = useZodForm({
		inputSchema: changePasswordSchema,
		validateDependencyFields: true,
		defaultValues: {
			currentPassword: '',
			newPassword: '',
			confirmPassword: ''
		} as FieldValues
	});
	const {changePassword, loading, error} = useChangePasswordForm({methods, t});
	const onSubmit = ({currentPassword, newPassword, confirmPassword}: FieldValues): void => {
		changePassword({
			payload: {
				currentPassword: currentPassword,
				newPassword: newPassword,
				confirmPassword: confirmPassword
			}
		});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<Stack gap="md">
					{changePasswordSchema.map((inputSchema: InputSchema) => (
						<Box key={inputSchema.name} style={{maxWidth: '450px'}}>
							<KbInputsRenderer inputSchema={inputSchema} />
						</Box>
					))}
					{error?.message && (
						<Box mt="md">
							<KbBlockquoteMessage>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error.message}</Text>
							</KbBlockquoteMessage>
						</Box>
					)}
					<Box mt="md">
						<KbButton
							schema={{
								label: t('account_settings.change_password'),
								type: 'submit',
								size: 'lg',
								fullWidth: false,
								loading,
								disabled: loading
							}}
						/>
					</Box>
				</Stack>
			</form>
		</FormProvider>
	);
};

export default ChangePassword;

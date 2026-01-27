'use client';

import React from 'react';
import {Box, Stack, Text} from '@mantine/core';
import {FieldValues, FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {handleFormErrors} from '@bloovo/web-core/error';
import {InputSchema, KbInputsRenderer, KbBlockquoteMessage, KbButton} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useChangePasswordForm} from '@users/_lib/hooks/use-change-password-form';
import {getChangePasswordSchema} from '@users/_lib/utils/change-password-schema';

export const ChangePassword = (): React.ReactNode => {
	const t = useTranslations();
	const tAuth = useTranslations('auth');
	const changePasswordSchema = getChangePasswordSchema({t: tAuth});
	const methods = useZodForm({
		inputSchema: changePasswordSchema,
		validateDependencyFields: true,
		// mode: 'onBlur' // Validate on blur so required validation appears when field is touched
		defaultValues: {
			currentPassword: '',
			newPassword: '',
			confirmPassword: ''
		} as FieldValues
	});
	const {changePassword, loading, error} = useChangePasswordForm({methods, t: tAuth});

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
						<Box key={inputSchema.name}>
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

'use client';

import {Box, Grid, GridCol, Stack, Text} from '@mantine/core';
import {FieldValues, FormProvider} from 'react-hook-form';
import {getChangePasswordSchema} from '@auth/_lib/utils/settings-change-password-schema';
import {useTranslations} from 'next-intl';
import {UseChangePasswordForm} from '@auth/_lib/components/security/hook/use-change-password-form';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import React from 'react';
import {handleFormErrors} from '@bloovo/web-core/error';
import {
	InputSchema,
	KbInputsRenderer,
	KbBlockquoteMessage,
	KbButton
} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const ChangePasswordForm = (): React.ReactNode => {
	const t = useTranslations('auth');
	const changePasswordSchema = getChangePasswordSchema({t});
	const methods = useZodForm({
		inputSchema: changePasswordSchema,
		validateDependencyFields: true
	});
	const {changePassword, loading, error} = UseChangePasswordForm({methods});

	const onSubmit = ({currentPassword, newPassword}: FieldValues): void => {
		changePassword({
			payload: {
				currentPassword: currentPassword,
				newPassword: newPassword
			},
			t
		});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<Stack>
					{changePasswordSchema.map((inputSchema: InputSchema) => (
						<Grid key={inputSchema.name}>
							<GridCol span={{md: 4}}>
								<KbInputsRenderer inputSchema={inputSchema} />
							</GridCol>
						</Grid>
					))}
					{error?.message && (
						<Box mt="lg">
							<KbBlockquoteMessage>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>
									{error.message}
								</Text>
							</KbBlockquoteMessage>
						</Box>
					)}
					<Box>
						<KbButton
							schema={{
								label: t('set_password'),
								type: 'submit',
								fullWidth: false,
								loading
							}}
						/>
					</Box>
				</Stack>
			</form>
		</FormProvider>
	);
};

export default ChangePasswordForm;

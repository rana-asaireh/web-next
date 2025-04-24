'use client';

import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {InputSchema} from '@core/ui/components/models/input-base.type';
import {Box, Grid, GridCol, Stack, Text} from '@mantine/core';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import {getChangePasswordSchema} from '@auth/_lib/utils/settings-change-password-schema';
import {useTranslations} from 'next-intl';
import {createZodSchema} from '@core/utils/validations/schema-validations/form-schema.validation';
import {zodResolver} from '@hookform/resolvers/zod';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {UseChangePasswordForm} from '@auth/_lib/components/security/hook/use-change-password-form';
import JbBlockquoteMessage from '@core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import React from 'react';
import {handleFormErrors} from '@/core/error/error';

const ChangePasswordForm = (): React.ReactNode => {
	const t = useTranslations('auth');
	const changePasswordSchema = getChangePasswordSchema({t});
	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: changePasswordSchema,
				validateDependencyFields: true
			})
		)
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
								<JbInputsRenderer inputSchema={inputSchema} />
							</GridCol>
						</Grid>
					))}
					{error?.message && (
						<Box mt="lg">
							<JbBlockquoteMessage>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>
									{error.message}
								</Text>
							</JbBlockquoteMessage>
						</Box>
					)}
					<Box>
						<JbButton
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

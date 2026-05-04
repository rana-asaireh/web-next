'use client';

import React from 'react';
import {Box, Grid, Stack} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {useResetPassword} from '@auth/_lib/hooks/use-reset-password';
import ResetPasswordSuccess from '../auth-checkpoint/reset-password-success';
import ResetPasswordInfo from './reset-password-info';
import ResetAuthInvalidLink from '@auth/_lib/components/auth-checkpoint/reset-auth-invalid-link';

const ResetPasswordForm: React.FC<{id: string; token: string; withLogout?: boolean}> = ({id, token, withLogout}) => {
	const t = useTranslations('auth');

	const {loading, submitted, methods, onSubmit, resetPasswordSchema, isLinkValid} = useResetPassword({
		id,
		token,
		withLogout
	});

	return (
		<Box py={{sm: 250}}>
			{!isLinkValid ? (
				<ResetAuthInvalidLink />
			) : submitted ? (
				<ResetPasswordSuccess />
			) : (
				<Grid justify="space-between" align="center">
					<Grid.Col span={{sm: 6}}>
						<ResetPasswordInfo />
					</Grid.Col>

					<Grid.Col span={{lg: 4, sm: 5}}>
						<FormProvider {...methods}>
							<form onSubmit={methods.handleSubmit(onSubmit)}>
								<Stack>
									{resetPasswordSchema.map((schema) => (
										<KbInputsRenderer key={schema.name} inputSchema={schema} />
									))}

									<KbButton
										schema={{
											type: 'submit',
											label: t('reset_password'),
											loading,
											disabled: loading || !methods.formState.isValid
										}}
									/>
								</Stack>
							</form>
						</FormProvider>
					</Grid.Col>
				</Grid>
			)}
		</Box>
	);
};

export default ResetPasswordForm;

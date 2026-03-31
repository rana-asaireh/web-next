'use client';

import React from 'react';
import {Box, Text, Grid, Stack} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbBlockquoteMessage, KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {useForgetPassword} from '@auth/_lib/hooks/use-forget-password';
import ForgetPasswordSuccess from './forget-password-success';
import ForgetPasswordInfo from './forget-password-info';
import {ForgetPasswordType} from '@auth/_lib/models/forget-password.type';

const ForgetPasswordForm: React.FC<{emailType: ForgetPasswordType}> = ({emailType}) => {
	const t = useTranslations('auth');
	const {loading, error, submitted, methods, onSubmit, forgetPasswordSchema} = useForgetPassword({emailType});

	return (
		<Box py={{sm: 100}}>
			{submitted ? (
				<ForgetPasswordSuccess email={methods.getValues('email') as string} emailType={emailType} />
			) : (
				<Grid justify="space-between" align="center">
					<Grid.Col span={{sm: 6}}>
						<ForgetPasswordInfo emailType={emailType} />
					</Grid.Col>
					<Grid.Col span={{lg: 4, sm: 5}}>
						<FormProvider {...methods}>
							<form onSubmit={methods.handleSubmit(onSubmit)}>
								<Stack>
									<KbInputsRenderer inputSchema={forgetPasswordSchema} />
									{error?.message && (
										<Box mt="lg">
											<KbBlockquoteMessage>
												<Text c="danger.5">{error?.message}</Text>
											</KbBlockquoteMessage>
										</Box>
									)}
									<KbButton
										schema={{
											type: 'submit',
											label: t('forget_password_page.submit'),
											loading: loading,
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

export default ForgetPasswordForm;

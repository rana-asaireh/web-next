'use client';

import React from 'react';
import {Box, Grid, Stack, Text, PinInput} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbButton, KbImage} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {useResetMfa} from '@auth/_lib/hooks/use-reset-mfa';
import ResetMfaSuccess from '../auth-checkpoint/reset-mfa-success';
import ResetMfaInfo from './reset-mfa-info';
import ResetAuthInvalidLink from '@auth/_lib/components/auth-checkpoint/reset-auth-invalid-link';

const ResetMfaForm: React.FC<{id: string; token: string}> = ({id, token}) => {
	const t = useTranslations('auth');
	const {loading, submitted, methods, onSubmit, code, confirmCode, qrCode, isLinkValid} = useResetMfa({id, token});

	return (
		<Box py={{sm: 200}}>
			{!isLinkValid ? (
				<ResetAuthInvalidLink />
			) : submitted ? (
				<ResetMfaSuccess />
			) : (
				<Grid justify="space-between" align="center">
					<Grid.Col span={{sm: 6}}>
						<ResetMfaInfo qrCode={qrCode} />
					</Grid.Col>

					<Grid.Col span={{lg: 4, sm: 5}}>
						<FormProvider {...methods}>
							<form onSubmit={methods.handleSubmit(onSubmit)}>
								<Stack>
									{qrCode && (
										<KbImage
											schema={{
												src: qrCode,
												alt: t('mfa_qr_code'),
												width: 200,
												height: 200
											}}
										/>
									)}

									<Text>{t('new_code')}</Text>
									<PinInput
										length={6}
										value={code}
										onChange={(val) => methods.setValue('code', val)}
										disabled={loading}
										size="lg"
									/>

									<Text>{t('confirm_code')}</Text>
									<PinInput
										length={6}
										value={confirmCode}
										onChange={(val) => methods.setValue('confirmCode', val)}
										disabled={loading}
										size="lg"
									/>

									<KbButton
										schema={{
											type: 'submit',
											label: t('reset_mfa_cta'),
											size: 'lg',
											loading,
											disabled: loading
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

export default ResetMfaForm;

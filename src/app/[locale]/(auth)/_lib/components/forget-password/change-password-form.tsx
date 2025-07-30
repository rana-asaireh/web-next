'use client';

import React, {ReactNode, useEffect} from 'react';
import {Box, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import ChangePasswordInputs from './change-password-inputs';
import {getChangePasswordInputSchema} from '@auth/_lib/utils/change-password-inputs-schema';
import {useTranslations} from 'next-intl';
import {useChangePassword} from '@auth/_lib/hooks/use-change-password';
import {useSearchParams} from 'next/navigation';
import {IChangePasswordPayload} from '@auth/_lib/models/change-password-payload.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {RecaptchaActionEnum} from '@core-adapter/_lib/constant/recaptcha.enum';
import useRecaptcha from '@core-adapter/_lib/hooks/use-recaptcha';
import {IKbButton, KbBlockquoteMessage, KbButton} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const ChangePasswordForm = (): ReactNode => {
	const t = useTranslations('auth');
	const searchParams = useSearchParams();
	const {
		userId = '',
		token = '',
		isFirstTime
	} = Object.fromEntries(searchParams.entries());
	const changePasswordSchema = getChangePasswordInputSchema({t});
	const {loading, error, changePassword} = useChangePassword({
		isFirstTime: !!isFirstTime,
		userId,
		token
	});
	const {executeRecaptcha} = useRecaptcha({
		action: RecaptchaActionEnum.RESET_PASSWORD
	});

	useEffect(() => {
		localStorage.removeItem('resetEmail');
	}, []);

	const changePasswordButtonSchema: IKbButton = {
		type: 'submit',
		label: t('set_password'),
		loading: loading,
		disabled: loading
	};

	const methods = useZodForm<IChangePasswordPayload>({
		inputSchema: changePasswordSchema,
		validateDependencyFields: true
	});

	const onSubmit = (data: IChangePasswordPayload) => {
		executeRecaptcha().then(async (recaptchaToken: string) => {
			changePassword(
				{
					...data,
					userId
				},
				token,
				!!isFirstTime,
				recaptchaToken
			);
		});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit)}>
				<ChangePasswordInputs
					changePasswordInputSchema={changePasswordSchema}
				/>
				{error?.message && (
					<Box mt="lg">
						<KbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error.message}
							</Text>
						</KbBlockquoteMessage>
					</Box>
				)}
				<Box mt="lg">
					<KbButton schema={{...changePasswordButtonSchema}} />
				</Box>
			</form>
		</FormProvider>
	);
};

export default ChangePasswordForm;

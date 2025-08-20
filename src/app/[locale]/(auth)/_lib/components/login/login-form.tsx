'use client';

import React from 'react';
import {Box, Text} from '@mantine/core';
import {FormProvider, SubmitHandler} from 'react-hook-form';
import LoginInputs from './login-inputs';
import {IKbButton, KbBlockquoteMessage, KbButton} from '@bloovo/web-core/ui';
import {getLoginInputSchema} from '@auth/_lib/utils/login-inputs-schema';
import {useTranslations} from 'next-intl';
import {ROUTES} from '@auth/_lib/constants/constants';
import {useSignIn} from '@auth/_lib/hooks/use-signin';
import {ISignInPayload} from '@auth/_lib/models/signin.interface';
import KbTokenWrapper from '@auth/_lib/components/kb-token-wrapper/kb-token-wrapper';
import {RecaptchaActionEnum} from '@core-adapter/_lib/constant/recaptcha.enum';
import useRecaptcha from '@core-adapter/_lib/hooks/use-recaptcha';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const LoginForm: React.FC = () => {
	const t = useTranslations('auth');
	const loginSchema = getLoginInputSchema({t});
	const {loading, error, signIn} = useSignIn({t});
	const {executeRecaptcha} = useRecaptcha({
		action: RecaptchaActionEnum.LOGIN
	});
	const loginButtonSchema: IKbButton = {
		type: 'submit',
		label: t('sign_in'),
		loading: loading,
		disabled: loading,
		color: 'primary'
	};

	const methods = useZodForm<ISignInPayload>({
		inputSchema: loginSchema,
		validateDependencyFields: true
	});

	const onSubmit: SubmitHandler<ISignInPayload> = async (
		data: ISignInPayload
	) => {
		executeRecaptcha().then(async (recaptchaToken: string) => {
			methods.setValue('email', data?.email?.trim());
			await signIn({data, recaptchaToken});
		});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit)}>
				<KbTokenWrapper t={t}>
					<LoginInputs loginInputsSchema={loginSchema}>
						<KbLink href={ROUTES.FORGET_PASSWORD}>
							{t('forget_password')}
						</KbLink>
					</LoginInputs>
					{error?.message && (
						<Box mt="lg">
							<KbBlockquoteMessage>
								<Text c="danger.5">{error?.message}</Text>
							</KbBlockquoteMessage>
						</Box>
					)}
					<Box mt="lg">
						<KbButton schema={loginButtonSchema} />
					</Box>
				</KbTokenWrapper>
			</form>
		</FormProvider>
	);
};

export default LoginForm;

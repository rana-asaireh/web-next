'use client';

import React from 'react';
import {Box, Text} from '@mantine/core';
import {FormProvider, SubmitHandler, useForm} from 'react-hook-form';
import LoginInputs from './login-inputs';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {getLoginInputSchema} from '@auth/_lib/utils/login-inputs-schema';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {zodResolver} from '@hookform/resolvers/zod';
import {useTranslations} from 'next-intl';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import {ROUTES} from '@auth/_lib/constants/constants';
import {useSignIn} from '@auth/_lib/hooks/use-signin';
import {ISignInPayload} from '@auth/_lib/models/signin.interface';
import JbBlockquoteMessage from '@/core/ui/components/jb-blockquote-message/jb-blockquote-message';
import JbTokenWrapper from '@/core/ui/components/jb-token-wrapper/jb-token-wrapper';
import {RecaptchaActionEnum} from '@/core/models/recaptcha.enum';
import useRecaptcha from '@/core/hooks/use-recaptcha';

const LoginForm: React.FC = () => {
	const t = useTranslations('auth');
	const loginSchema = getLoginInputSchema({t});
	const {loading, error, signIn} = useSignIn({t});
	const {executeRecaptcha} = useRecaptcha({
		action: RecaptchaActionEnum.LOGIN
	});
	const loginButtonSchema: IJbButton = {
		type: 'submit',
		label: t('sign_in'),
		loading: loading,
		disabled: loading
	};

	const methods = useForm<ISignInPayload>({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: loginSchema,
				validateDependencyFields: true
			})
		)
	});

	const onSubmit: SubmitHandler<ISignInPayload> = async (data) => {
		executeRecaptcha().then(async (recaptchaToken: string) => {
			methods.setValue('email', data?.email?.trim());
			await signIn({data, recaptchaToken});
		});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit)}>
				<JbTokenWrapper t={t}>
					<LoginInputs loginInputsSchema={loginSchema}>
						<JbLink href={ROUTES.FORGET_PASSWORD}>
							{t('forget_password')}
						</JbLink>
					</LoginInputs>
					{error?.message && (
						<Box mt="lg">
							<JbBlockquoteMessage>
								<Text c="danger.5">{error?.message}</Text>
							</JbBlockquoteMessage>
						</Box>
					)}
					<Box mt="lg">
						<JbButton schema={loginButtonSchema} />
					</Box>
				</JbTokenWrapper>
			</form>
		</FormProvider>
	);
};

export default LoginForm;

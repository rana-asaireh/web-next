'use client';

import React from 'react';
import {Box, Text} from '@mantine/core';
import {useForm, FormProvider, SubmitHandler} from 'react-hook-form';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {zodResolver} from '@hookform/resolvers/zod';
import {useTranslations} from 'next-intl';
import {getEmployerRegisterInputsSchema} from '@auth/_lib/utils/employer-register-schema';
import EmployerRegisterInputs from './employer-register-inputs';
import {ISignUpPayload} from '@auth/_lib/models/signup.interface';
import {useEmployerSignUp} from '@auth/_lib/hooks/use-employer-signup';
import JbBlockquoteMessage from '@/core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {RecaptchaActionEnum} from '@/core/models/recaptcha.enum';
import useRecaptcha from '@/core/hooks/use-recaptcha';

const EmployerRegisterForm: React.FC = () => {
	const t = useTranslations('auth');
	const employerRegisterSchema = getEmployerRegisterInputsSchema({t});
	const {loading, error, signUp} = useEmployerSignUp();
	const {executeRecaptcha} = useRecaptcha({
		action: RecaptchaActionEnum.SIGNUP
	});
	const signupButtonSchema: IJbButton = {
		type: 'submit',
		label: t('sign_up'),
		loading: loading,
		disabled: loading
	};

	const methods = useForm<ISignUpPayload>({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: employerRegisterSchema,
				validateDependencyFields: true
			})
		)
	});

	const onSubmit: SubmitHandler<ISignUpPayload> = async (data) => {
		executeRecaptcha().then(async (recaptchaToken: string) => {
			methods.setValue('companyName', data?.companyName?.trim());
			methods.setValue('email', data?.email?.trim());
			await signUp({data, recaptchaToken});
		});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit)}>
				<EmployerRegisterInputs
					employerRegisterInputsSchema={employerRegisterSchema}
				/>
				{error?.message && (
					<Box mt="lg">
						<JbBlockquoteMessage>
							<Text c="danger.5">{error?.message}</Text>
						</JbBlockquoteMessage>
					</Box>
				)}
				<Box mt="lg">
					<JbButton schema={signupButtonSchema} />
				</Box>
			</form>
		</FormProvider>
	);
};

export default EmployerRegisterForm;

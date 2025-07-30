'use client';

import React from 'react';
import {Box, Text} from '@mantine/core';
import {FormProvider, SubmitHandler} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {getEmployerRegisterInputsSchema} from '@auth/_lib/utils/user-register-schema';
import {ISignUpPayload} from '@auth/_lib/models/signup.interface';
import {useEmployerSignUp} from '@auth/_lib/hooks/use-employer-signup';
import RegisterInputs from '@auth/_lib/components/register/register-inputs';
import {getSignupButtonSchema} from '@auth/_lib/utils/user-register';
import {IKbButton, KbBlockquoteMessage, KbButton} from '@bloovo/web-core/ui';
import useRecaptcha from '@core-adapter/_lib/hooks/use-recaptcha';
import {RecaptchaActionEnum} from '@core-adapter/_lib/constant/recaptcha.enum';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const EmployerRegisterForm: React.FC = () => {
	const t = useTranslations('auth');
	const employerRegisterSchema = getEmployerRegisterInputsSchema({t});
	const {loading, error, signUp} = useEmployerSignUp();
	const {executeRecaptcha} = useRecaptcha({
		action: RecaptchaActionEnum.SIGNUP
	});
	const signupButtonSchema: IKbButton = getSignupButtonSchema({loading, t});

	const methods = useZodForm<ISignUpPayload>({
		inputSchema: employerRegisterSchema,
		validateDependencyFields: true
	});

	const onSubmit: SubmitHandler<ISignUpPayload> = async (data) => {
		executeRecaptcha().then(async (recaptchaToken: string) => {
			const companyName = data?.companyName;
			const payload = {
				...data,
				translations: {
					EN: {
						companyName
					}
				}
			};

			await signUp({data: payload, recaptchaToken});
		});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit)}>
				<RegisterInputs registerInputsSchema={employerRegisterSchema} />
				{error?.message && (
					<Box mt="lg">
						<KbBlockquoteMessage>
							<Text c="danger.5">{error?.message}</Text>
						</KbBlockquoteMessage>
					</Box>
				)}
				<Box mt="lg">
					<KbButton schema={signupButtonSchema} />
				</Box>
			</form>
		</FormProvider>
	);
};

export default EmployerRegisterForm;

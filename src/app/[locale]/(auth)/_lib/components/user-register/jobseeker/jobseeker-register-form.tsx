'use client';

import React from 'react';
import {Stack, Text} from '@mantine/core';
import {FormProvider, SubmitHandler} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {ISignUpPayload} from '@auth/_lib/models/signup.interface';
import useRecaptcha from '@core-adapter/_lib/hooks/use-recaptcha';
import {RecaptchaActionEnum} from '@core-adapter/_lib/constant/recaptcha.enum';
import RegisterInputs from '@auth/_lib/components/register/register-inputs';
import useJobseekerSignup from '@auth/_lib/hooks/use-jobseeker-signup';
import {getJobseekerRegisterInputsSchema} from '@auth/_lib/utils/user-register-schema';
import {getSignupButtonSchema} from '@auth/_lib/utils/user-register';
import {handleFormErrors} from '@bloovo/web-core/error';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IKbButton, KbBlockquoteMessage, KbButton} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const JobseekerRegisterForm: React.FC = () => {
	const t = useTranslations('auth');
	const jobseekerRegisterSchema = getJobseekerRegisterInputsSchema({t});
	const {loading, error, signUp} = useJobseekerSignup();
	const {executeRecaptcha} = useRecaptcha({
		action: RecaptchaActionEnum.SIGNUP
	});

	const signupButtonSchema: IKbButton = getSignupButtonSchema({loading, t});

	const methods = useZodForm<ISignUpPayload>({
		inputSchema: jobseekerRegisterSchema,
		validateDependencyFields: true
	});

	const onSubmit: SubmitHandler<ISignUpPayload> = async (data) => {
		executeRecaptcha().then(async (recaptchaToken: string) => {
			await signUp({data, recaptchaToken});
		});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<Stack gap="lg">
					<RegisterInputs
						registerInputsSchema={jobseekerRegisterSchema}
					/>
					{error?.message && (
						<KbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error?.message}
							</Text>
						</KbBlockquoteMessage>
					)}
					<KbButton schema={signupButtonSchema} />
				</Stack>
			</form>
		</FormProvider>
	);
};

export default JobseekerRegisterForm;

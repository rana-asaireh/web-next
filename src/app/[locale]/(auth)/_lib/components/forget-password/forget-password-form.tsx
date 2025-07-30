import React from 'react';
import {Box, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import ForgetPasswordInputs from './forget-password-inputs';
import {getForgetPasswordInputSchema} from '@auth/_lib/utils/forget-password-inputs-schema';
import {useTranslations} from 'next-intl';
import {IForgetPasswordPayload} from '@auth/_lib/models/forget-password.interface';
import {useForgetPassword} from '@auth/_lib/hooks/use-forget-password';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {RecaptchaActionEnum} from '@core-adapter/_lib/constant/recaptcha.enum';
import useRecaptcha from '@core-adapter/_lib/hooks/use-recaptcha';
import {IKbButton, KbBlockquoteMessage, KbButton} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const ForgetPasswordForm = (): React.ReactElement => {
	const t = useTranslations('auth');
	const forgetPasswordSchema = getForgetPasswordInputSchema({t});
	const {loading, error, forgetPassword} = useForgetPassword();
	const {executeRecaptcha} = useRecaptcha({
		action: RecaptchaActionEnum.FORGET_PASSWORD
	});
	const forgetPasswordButtonSchema: IKbButton = {
		type: 'submit',
		label: t('submit'),
		loading: loading,
		disabled: loading
	};

	const methods = useZodForm<IForgetPasswordPayload>({
		inputSchema: forgetPasswordSchema,
		validateDependencyFields: true
	});

	const {
		formState: {isValid}
	} = methods;

	const onSubmit = async (data: IForgetPasswordPayload) => {
		executeRecaptcha().then(async (recaptchaToken: string) => {
			await forgetPassword({
				data,
				recaptchaToken
			});
		});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit)}>
				<ForgetPasswordInputs
					forgetPasswordInputSchema={forgetPasswordSchema}
				/>
				{error?.message && (
					<Box mt="lg">
						<KbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error?.message}
							</Text>
						</KbBlockquoteMessage>
					</Box>
				)}
				<Box mt="lg">
					<KbButton
						schema={{
							...forgetPasswordButtonSchema,
							disabled: !isValid
						}}
					/>
				</Box>
			</form>
		</FormProvider>
	);
};

export default ForgetPasswordForm;

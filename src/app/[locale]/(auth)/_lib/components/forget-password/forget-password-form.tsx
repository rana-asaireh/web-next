import React from 'react';
import {Box, Text} from '@mantine/core';
import {useForm, SubmitHandler, FormProvider} from 'react-hook-form';
import ForgetPasswordInputs from './forget-password-inputs';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {getForgetPasswordInputSchema} from '@auth/_lib/utils/forget-password-inputs-schema';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {zodResolver} from '@hookform/resolvers/zod';
import {useTranslations} from 'next-intl';
import {IForgetPasswordPayload} from '@auth/_lib/models/forget-password.interface';
import JbBlockquoteMessage from '@/core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {useForgetPassword} from '@auth/_lib/hooks/use-forget-password';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {RecaptchaActionEnum} from '@/core/models/recaptcha.enum';
import useRecaptcha from '@/core/hooks/use-recaptcha';

const ForgetPasswordForm = (): React.ReactElement => {
	const t = useTranslations('auth');
	const forgetPasswordSchema = getForgetPasswordInputSchema({t});
	const {loading, error, forgetPassword} = useForgetPassword();
	const {executeRecaptcha} = useRecaptcha({
		action: RecaptchaActionEnum.FORGET_PASSWORD
	});
	const forgetPasswordButtonSchema: IJbButton = {
		type: 'submit',
		label: t('submit'),
		loading: loading,
		disabled: loading
	};

	const methods = useForm<IForgetPasswordPayload>({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: forgetPasswordSchema,
				validateDependencyFields: true
			})
		)
	});

	const {
		formState: {isValid}
	} = methods;

	const onSubmit: SubmitHandler<IForgetPasswordPayload> = async (data) => {
		executeRecaptcha().then(async (recaptchaToken: string) => {
			await forgetPassword({data, recaptchaToken});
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
						<JbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error?.message}
							</Text>
						</JbBlockquoteMessage>
					</Box>
				)}
				<Box mt="lg">
					<JbButton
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

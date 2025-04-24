'use client';

import React, {ReactNode, useEffect} from 'react';
import {Box, Text} from '@mantine/core';
import {useForm, FormProvider} from 'react-hook-form';
import ChangePasswordInputs from './change-password-inputs';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {getChangePasswordInputSchema} from '@auth/_lib/utils/change-password-inputs-schema';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {zodResolver} from '@hookform/resolvers/zod';
import {useTranslations} from 'next-intl';
import {useChangePassword} from '@auth/_lib/hooks/use-change-password';
import JbBlockquoteMessage from '@/core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {useSearchParams} from 'next/navigation';
import {IChangePasswordPayload} from '@auth/_lib/models/change-password-payload.interface';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {RecaptchaActionEnum} from '@/core/models/recaptcha.enum';
import useRecaptcha from '@/core/hooks/use-recaptcha';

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

	const changePasswordButtonSchema: IJbButton = {
		type: 'submit',
		label: t('set_password'),
		loading: loading,
		disabled: loading
	};

	const methods = useForm<IChangePasswordPayload>({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: changePasswordSchema,
				validateDependencyFields: true
			})
		)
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
						<JbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error.message}
							</Text>
						</JbBlockquoteMessage>
					</Box>
				)}
				<Box mt="lg">
					<JbButton schema={{...changePasswordButtonSchema}} />
				</Box>
			</form>
		</FormProvider>
	);
};

export default ChangePasswordForm;

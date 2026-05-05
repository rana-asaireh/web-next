import {useState, useTransition} from 'react';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {
	IForgetPasswordPayload,
	IHandleForgetPassword,
	IUseForgetPassword
} from '@auth/_lib/models/forget-password.interface';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch} from '@bloovo/web-core/utils';
import {ForgetPasswordType} from '@auth/_lib/models/forget-password.type';
import {RecaptchaActionEnum} from '@core-adapter/_lib/constant/recaptcha.enum';
import useRecaptcha from '@core-adapter/_lib/hooks/use-recaptcha';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {SubmitHandler} from 'react-hook-form';
import {getForgetPasswordSchema} from '@auth/_lib/utils/forget-password-schema';
import {useTranslations} from 'next-intl';

export const useForgetPassword = ({emailType}: {emailType: ForgetPasswordType}): IUseForgetPassword => {
	const t = useTranslations('auth');
	const forgetPasswordSchema = getForgetPasswordSchema({t});
	const [isRedirecting, startTransition] = useTransition();
	const [submitted, setSubmitted] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const {executeRecaptcha} = useRecaptcha({
		action: RecaptchaActionEnum.FORGET_PASSWORD
	});

	const methods = useZodForm<{email: string}>({
		inputSchema: [forgetPasswordSchema],
		mode: 'onChange'
	});

	const handleForgetPassword = async ({payload, recaptchaToken}: IHandleForgetPassword): Promise<void> => {
		const body: IForgetPasswordPayload = {
			...payload,
			token: recaptchaToken
		};

		return (await kbFetch(API_LINKS.FORGET_PASSWORD, {
			method: 'POST',
			payload: body
		})) as void;
	};

	const onSubmit: SubmitHandler<{email: string}> = async (data: {email: string}) => {
		startTransition(async () => {
			const recaptchaToken = await executeRecaptcha();
			resetErrors();
			try {
				await handleForgetPassword({
					payload: {
						email: data.email.trim(),
						emailType: emailType
					},
					recaptchaToken
				});

				setSubmitted(true);
			} catch (error) {
				setErrors(error as Error);
			}
		});
	};

	return {
		loading: isRedirecting,
		error,
		submitted,
		methods,
		onSubmit,
		forgetPasswordSchema
	};
};

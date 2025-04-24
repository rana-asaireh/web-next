import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {IForgetPasswordPayload} from '@auth/_lib/models/forget-password.interface';
import {ROUTES} from '@auth/_lib/constants/constants';
import {Errors} from '@core/models/error.class';
import useError from '@hooks/use-error';
import {generateOptionsWithRecaptcha} from '@/core/utils/recaptcha';

export const useForgetPassword = (): {
	loading: boolean;
	resetEmail: string | null;
	error: Errors | null;
	forgetPassword: ({
		data,
		recaptchaToken
	}: {
		data: IForgetPasswordPayload;
		recaptchaToken: string;
	}) => Promise<void>;
} => {
	const [loading, setLoading] = useState(false);
	const [resetEmail, setResetEmail] = useState<string | null>(null);
	const {error, setErrors, resetErrors} = useError();
	const router = useRouter();

	const handleForgetPassword = async (
		payload: IForgetPasswordPayload,
		recaptchaToken: string
	): Promise<void> => {
		const {options} = generateOptionsWithRecaptcha({
			payload,
			recaptchaToken
		});
		await jbFetch(API_LINKS.FORGET_PASSWORD, options);
	};

	const forgetPassword = async ({
		data,
		recaptchaToken
	}: {
		data: IForgetPasswordPayload;
		recaptchaToken: string;
	}): Promise<void> => {
		setLoading(true);
		resetErrors();
		try {
			await handleForgetPassword(data, recaptchaToken);
			setResetEmail(data.email);
			localStorage.setItem('resetEmail', data.email);
			router.push(`${ROUTES.EMAIL_CHECKPOINT_PASSWORD_CHANGE_REQUEST}`);
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	return {
		loading,
		resetEmail,
		error,
		forgetPassword
	};
};

import {useState} from 'react';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {ISignUpPayload} from '@auth/_lib/models/signup.interface';
import {useRouter} from 'next/navigation';
import {ROUTES} from '@auth/_lib/constants/constants';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {generateOptionsWithRecaptcha, kbFetch} from '@bloovo/web-core/utils';

export const useEmployerSignUp = (): {
	loading: boolean;
	error: Errors | null;
	signUp: ({
		data,
		recaptchaToken
	}: {
		data: ISignUpPayload;
		recaptchaToken: string;
	}) => Promise<void>;
} => {
	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();

	const handleSignUp = async ({
		payload,
		recaptchaToken
	}: {
		payload: ISignUpPayload;
		recaptchaToken: string;
	}): Promise<unknown> => {
		const {options} = generateOptionsWithRecaptcha({
			payload,
			recaptchaToken
		});

		return (await kbFetch(API_LINKS.EMPLOYER_SIGN_UP, options)) as unknown;
	};

	const signUp = async ({
		data,
		recaptchaToken
	}: {
		data: ISignUpPayload;
		recaptchaToken: string;
	}): Promise<void> => {
		setLoading(true);
		resetErrors();
		try {
			await handleSignUp({payload: data, recaptchaToken});
			router.push(ROUTES.EMPLOYER_SIGNUP_COMPLETED_CHECKPOINT); // route to the next step to complete registration
		} catch (error) {
			setErrors(error as Error);
			setLoading(false);
		}
	};

	return {
		loading,
		error,
		signUp
	};
};

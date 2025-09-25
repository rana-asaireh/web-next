import {useState} from 'react';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {ISignUpPayload} from '@auth/_lib/models/signup.interface';
import {useRouter} from 'next/navigation';
import {ROUTES} from '@auth/_lib/constants/routes.constants';
import {IUseJobseekerSignup} from '@auth/_lib/models/jobseeker-signup.interface';
import {generateOptionsWithRecaptcha, kbFetch} from '@bloovo/web-core/utils';
import {useError} from '@bloovo/web-core/hooks';

export const useJobseekerSignup = (): IUseJobseekerSignup => {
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

		return (await kbFetch(API_LINKS.JOBSEEKER_SIGNUP, options)) as unknown;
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
			router.push(ROUTES.JOBSEEKER_SIGNUP_COMPLETED_CHECKPOINT); // route to the next step to complete registration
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

export default useJobseekerSignup;

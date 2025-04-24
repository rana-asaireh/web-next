import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {setCurrentUser} from '@users/_lib/utils/users-management';
import {
	isValidUser,
	redirectToAuthorizedRoute
} from '@auth/_lib/utils/authorization-managment';
import {
	ISignInPayload,
	ISignInEmployerResponse
} from '@auth/_lib/models/signin.interface';
import {Errors} from '@core/models/error.class';
import useError from '@hooks/use-error';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {generateOptionsWithRecaptcha} from '@/core/utils/recaptcha';
import {isValidUserType} from '@users/_lib/utils/user-permissions';

export const useSignIn = ({
	t
}: {
	t: ITranslateFunction;
}): {
	loading: boolean;
	error: Errors | null;
	signIn: ({
		data,
		recaptchaToken
	}: {
		data: ISignInPayload;
		recaptchaToken: string;
	}) => Promise<void>;
} => {
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const router = useRouter();

	const handleSignIn = async ({
		payload,
		recaptchaToken
	}: {
		payload: ISignInPayload;
		recaptchaToken: string;
	}): Promise<ISignInEmployerResponse> => {
		const {options} = generateOptionsWithRecaptcha({
			payload,
			recaptchaToken
		});

		return (await jbFetch(
			API_LINKS.LOGIN,
			options
		)) as ISignInEmployerResponse;
	};

	const signIn = async ({
		data,
		recaptchaToken
	}: {
		data: ISignInPayload;
		recaptchaToken: string;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			const {
				accessToken,
				refreshToken,
				type,
				companyName,
				email,
				_id,
				completed,
				confirmed,
				permissions,
				fullName
			} = await handleSignIn({payload: data, recaptchaToken});

			const {remember} = data;
			const isThisValidUserType = isValidUserType({type});

			if (isValidUser({type, accessToken, refreshToken})) {
				await setCurrentUser({
					accessToken,
					refreshToken,
					remember,
					type,
					companyName,
					email,
					_id,
					completed,
					confirmed,
					permissions,
					fullName: fullName as string
				});
				redirectToAuthorizedRoute({router});
			} else if (!isThisValidUserType) {
				// TODO: will be removed when have jobseeker
				throw new Errors({errors: t('not_user')});
			}
		} catch (error) {
			setErrors(error as Error);
			setLoading(false);
		}
	};

	return {
		loading,
		error,
		signIn
	};
};

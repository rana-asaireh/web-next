import {useState} from 'react';
import {useRouter} from 'next/navigation';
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
import {isValidUserType} from '@users/_lib/utils/user-permissions';
import {useError} from '@bloovo/web-core/hooks';
import {ITranslateFunction, Errors} from '@bloovo/web-core/models';
import {kbFetch} from '@bloovo/web-core/utils';
import {encryptPassword} from '@auth/_lib/utils/password-encryption';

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
		const password = await encryptPassword({password: payload.password});
		const body = {
			...payload,
			password,
			token: recaptchaToken
		};

		return (await kbFetch(API_LINKS.LOGIN, {
			method: 'POST',
			payload: body
		})) as ISignInEmployerResponse;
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
				fullName,
				translations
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
					fullName: fullName as string,
					translations
				});
				redirectToAuthorizedRoute({
					router,
					accessToken,
					type,
					completed,
					permissions
				});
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

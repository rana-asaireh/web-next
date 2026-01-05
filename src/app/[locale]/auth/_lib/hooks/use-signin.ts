import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {setCurrentUser} from '@users/_lib/utils/users-management';
import {isAuthenticatedUser} from '@auth/_lib/utils/authorization-managment';
import {ISignInPayload} from '@auth/_lib/models/signin.interface';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {kbFetch} from '@bloovo/web-core/utils';
import {decryptUserData, encryptPassword} from '@auth/_lib/utils/user-encryption';
import {redirectToAuthorizedRoute} from '../utils/routes-management';
import {IUserApiResponse} from '@users/_lib/models/user.interface';
import {setUserDataStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {getAllUserPermissionNames} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const useSignIn = (): {
	loading: boolean;
	error: Errors | null;
	signIn: ({data, recaptchaToken}: {data: ISignInPayload; recaptchaToken: string}) => Promise<void>;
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
	}): Promise<IUserApiResponse> => {
		const password = await encryptPassword({password: payload.password});
		const body = {
			...payload,
			password,
			token: recaptchaToken
		};

		return (await kbFetch(API_LINKS.LOGIN, {
			method: 'POST',
			payload: body
		})) as IUserApiResponse;
	};

	const signIn = async ({data, recaptchaToken}: {data: ISignInPayload; recaptchaToken: string}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			const {
				user,
				token: accessToken,
				refresh_token: refreshToken
			} = await handleSignIn({
				payload: data,
				recaptchaToken
			});
			const userData = decryptUserData({user});
			const {remember = false} = data;
			const {type, completed, roles} = userData as IUserFullData & {completed?: boolean};
			if (
				isAuthenticatedUser({
					accessToken,
					refreshToken
				})
			) {
				await setCurrentUser({
					userData: {
						...userData,
						accessToken,
						refreshToken,
						completed
					},
					remember
				});
				//TODO::Remove store user from local storage or session storage after finishing refactor
				setUserDataStorage({
					user: {
						user: userData,
						token: accessToken,
						refresh_token: refreshToken
					},
					remember
				});
				const permissions = getAllUserPermissionNames({roles: roles || []});
				const userDataWithPermissions = {
					...userData,
					permissions
				};

				redirectToAuthorizedRoute({
					router,
					accessToken,
					type,
					completed,
					user: userDataWithPermissions
				});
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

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
	ISignInResponse
} from '@auth/_lib/models/signin.interface';
import {
	getAllUserPermissionNames,
	isValidUserType
} from '@users/_lib/utils/user-permissions';
import {useError} from '@bloovo/web-core/hooks';
import {ITranslateFunction, Errors} from '@bloovo/web-core/models';
import {kbFetch} from '@bloovo/web-core/utils';
import {
	decryptUserData,
	encryptPassword
} from '@auth/_lib/utils/user-encryption';
import {
	IJobseekerUserData,
	IRole
} from '@users/_lib/models/user-data.interface';
import {setUserPermissionsStorage} from '../utils/user-permissions';
import {setCurrentUserInStorage} from '@/app/[locale]/(users)/_lib/utils/user-client-storage-management';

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
	}): Promise<ISignInResponse> => {
		const password = await encryptPassword({password: payload.password});
		const body = {
			...payload,
			password,
			token: recaptchaToken
		};

		return (await kbFetch(API_LINKS.LOGIN, {
			method: 'POST',
			payload: body
		})) as ISignInResponse;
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
				user,
				token: accessToken,
				refresh_token: refreshToken
			} = await handleSignIn({
				payload: data,
				recaptchaToken
			});
			const userData = decryptUserData({user});
			const {remember = false} = data;
			const {type, completed, roles} = userData as IJobseekerUserData;
			const isThisValidUserType = isValidUserType({type});
			if (
				isValidUser({
					type,
					accessToken,
					refreshToken
				})
			) {
				const userPermissions = getAllUserPermissionNames({
					roles: roles as IRole[]
				});
				await setCurrentUser({
					userData: {...userData, accessToken, refreshToken},
					remember
				});
				// Set user data in local storage to sync with angular project
				//TODO: Remove user from storage when entire project ready
				setCurrentUserInStorage({
					userStorageData: {
						user: userData,
						token: accessToken,
						refresh_token: refreshToken
					},
					rememberMe: remember
				});
				// Set user permissions in local/session storage
				setUserPermissionsStorage({
					permissions: userPermissions
				});
				redirectToAuthorizedRoute({
					router,
					accessToken,
					type,
					completed
					// TODO:: will back and will return later when added permission
					// permissions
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

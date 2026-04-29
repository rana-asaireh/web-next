import {useEffect, useState} from 'react';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch} from '@bloovo/web-core/utils';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useTranslations} from 'next-intl';
import {SubmitHandler} from 'react-hook-form';
import {encryptPassword} from '@auth/_lib/utils/user-encryption';
import {IResetPasswordForm, IUseResetPassword} from '@auth/_lib/models/reset-password.interface';
import {getResetPasswordSchema} from '@auth/_lib/utils/reset-password-schema';

export const useResetPassword = ({
	id,
	token,
	withLogout
}: {
	id: string;
	token: string;
	withLogout?: boolean;
}): IUseResetPassword => {
	const t = useTranslations('auth');
	const [loading, setLoading] = useState(false);
	const [submitted, setSubmitted] = useState(false);
	const [isLinkValid, setIsLinkValid] = useState(true);
	const {error, setErrors} = useError();
	const resetPasswordSchema = getResetPasswordSchema({t});
	const methods = useZodForm<IResetPasswordForm>({
		inputSchema: resetPasswordSchema,
		validateDependencyFields: true,
		mode: 'onChange'
	});

	const validateToken = async () => {
		if (!id || !token) {
			setIsLinkValid(false);

			return;
		}
		try {
			await kbFetch(API_LINKS.RESET_PASSWORD({id, token}));
			setIsLinkValid(true);
		} catch (_error) {
			setIsLinkValid(false);
		}
	};

	useEffect(() => {
		validateToken();
	}, [id, token]);

	const onSubmit: SubmitHandler<IResetPasswordForm> = async (data) => {
		setLoading(true);
		try {
			const password = await encryptPassword({password: data.password});
			const passwordConfirmation = await encryptPassword({password: data.confirmPassword});
			await kbFetch(API_LINKS.RESET_PASSWORD({id, token, withLogout}), {
				method: 'PUT',
				payload: {
					password,
					password_confirmation: passwordConfirmation
				}
			});
			setSubmitted(true);
		} catch (err) {
			setErrors(err as Error);
		} finally {
			setLoading(false);
		}
	};

	return {
		loading,
		error,
		submitted,
		isLinkValid,
		methods,
		onSubmit,
		resetPasswordSchema
	};
};

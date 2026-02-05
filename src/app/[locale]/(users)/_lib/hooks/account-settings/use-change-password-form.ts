import {useState} from 'react';
import {UseFormReturn} from 'react-hook-form';
import {useError} from '@bloovo/web-core/hooks';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {ACCOUNT_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {encryptPassword} from '@auth/_lib/utils/user-encryption';
import {IChangePasswordFormPayload} from '@users/_lib/models/account-settings.interface';

export const useChangePasswordForm = ({
	methods,
	t
}: {
	methods: UseFormReturn;
	t: ITranslateFunction;
}): {
	loading: boolean;
	error: Errors | null;
	changePassword: ({payload}: {payload: IChangePasswordFormPayload}) => Promise<void>;
} => {
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const changePassword = async ({payload}: {payload: IChangePasswordFormPayload}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			// Encrypt all passwords before sending
			const [encryptedOldPassword, encryptedNewPassword, encryptedConfirmPassword] = await Promise.all([
				encryptPassword({password: payload.currentPassword}),
				encryptPassword({password: payload.newPassword}),
				encryptPassword({password: payload.confirmPassword})
			]);
			await kbFetch(ACCOUNT_SETTINGS_APIS.CHANGE_PASSWORD, {
				method: 'PUT',
				payload: {
					old_password: encryptedOldPassword,
					password: encryptedNewPassword,
					confirmation_password: encryptedConfirmPassword
				}
			});
			showSuccessToast({
				// Match master-web: job_seeker.password_changed_successfully
				title: t('job_seeker.password_changed_successfully'),
				message: '',
				t
			});
			setLoading(false);
			methods.reset();
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	return {
		loading,
		error,
		changePassword
	};
};

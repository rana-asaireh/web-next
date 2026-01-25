import {useState} from 'react';
import {UseFormReturn} from 'react-hook-form';
import {useError} from '@bloovo/web-core/hooks';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {ACCOUNT_SETTINGS_APIS} from '../constants/apis';

export interface IChangePasswordFormPayload {
	currentPassword: string;
	newPassword: string;
	confirmPassword: string;
}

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
			// Use the same API endpoint as master-web: PUT /users/change-password
			// Payload structure matches master-web: {old_password, password, confirmation_password}
			await kbFetch(ACCOUNT_SETTINGS_APIS.CHANGE_PASSWORD, {
				method: 'PUT',
				payload: {
					old_password: payload.currentPassword,
					password: payload.newPassword,
					confirmation_password: payload.confirmPassword
				}
			});
			showSuccessToast({
				title: 'Successfully Updated!',
				message: t('account_settings.password_changed_successfully'),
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

import {useState} from 'react';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {IChangePasswordPayload} from '@auth/_lib/models/change-password.interface';
import {UseFormReturn} from 'react-hook-form';
import {SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {Errors} from '@core/models/error.class';
import useError from '@hooks/use-error';
import {ITranslateFunction} from '@core/models/translation.interface';
import {showSuccessToast} from '@/core/utils/notifications';

export const UseChangePasswordForm = ({
	methods
}: {
	methods: UseFormReturn;
}): {
	loading: boolean;
	error: Errors | null;
	changePassword: ({
		payload,
		t
	}: {
		payload: IChangePasswordPayload;
		t: ITranslateFunction;
	}) => Promise<void>;
} => {
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();

	const changePassword = async ({
		payload,
		t
	}: {
		payload: IChangePasswordPayload;
		t: ITranslateFunction;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			await jbFetch(SETTINGS_API_LINKS.SETTINGS_CHANGE_PASSWORD, {
				method: 'PATCH',
				payload
			});
			showSuccessToast({
				title: t('successfully_updated'),
				message: t('your_password_has_been_successfully_updated'),
				t
			});
			setLoading(false);

			return methods.reset();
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

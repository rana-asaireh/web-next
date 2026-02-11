'use client';

import {useTransition} from 'react';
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
	const [isPending, startTransition] = useTransition();
	const {error, setErrors, resetErrors} = useError();
	const changePassword = async ({payload}: {payload: IChangePasswordFormPayload}): Promise<void> => {
		resetErrors();

		await new Promise<void>((resolve, reject) => {
			startTransition(() => {
				(async () => {
					try {
						const [encryptedOldPassword, encryptedNewPassword, encryptedConfirmPassword] =
							await Promise.all([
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
							title: t('job_seeker.password_changed_successfully'),
							message: '',
							t
						});
						methods.reset();
						resolve();
					} catch (error) {
						setErrors(error as Errors);
						reject(error as Error);
					}
				})();
			});
		});
	};

	return {
		loading: isPending,
		error,
		changePassword
	};
};

'use client';

import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {kbFetch} from '@bloovo/web-core/utils';
import {ACCOUNT_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {encryptPassword} from '@auth/_lib/utils/user-encryption';
import {logout} from '@auth/_lib/utils/authorization-managment';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IFormMethods} from '@users/_lib/models/account-settings.interface';

export const useChangePrivacySettings = ({
	methods
}: {
	methods: IFormMethods;
}): {
	loading: boolean;
	error: Errors | null;
	withdrawConsent: (password: string) => Promise<void>;
	deleteAccount: (password: string) => Promise<void>;
	user?: IUserFullData;
} => {
	const {userFullData} = useCurrentUserContext();
	const {error, setErrors, resetErrors} = useError();
	const loading = methods.formState.isSubmitting;

	const withdrawConsent = async (password: string): Promise<void> => {
		resetErrors();
		try {
			const encryptedPassword = await encryptPassword({password});
			await kbFetch(ACCOUNT_SETTINGS_APIS.WITHDRAW_CONSENT, {
				method: 'PUT',
				payload: {
					undo: false,
					password: encryptedPassword
				}
			});
			await logout();
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	const deleteAccount = async (password: string): Promise<void> => {
		resetErrors();
		try {
			const encryptedPassword = await encryptPassword({password});
			await kbFetch(ACCOUNT_SETTINGS_APIS.DELETE_ACCOUNT, {
				method: 'DELETE',
				payload: {
					password: encryptedPassword
				}
			});
			await logout();
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	return {
		loading,
		error,
		withdrawConsent,
		deleteAccount,
		user: userFullData
	};
};

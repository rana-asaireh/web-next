'use client';

import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {kbFetch} from '@bloovo/web-core/utils';
import {USER_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {encryptPassword} from '@auth/_lib/utils/user-encryption';
import {logout} from '@auth/_lib/utils/authorization-managment';
import {IWithdrawConsentFormValues} from '@users/_lib/models/user-settings.interface';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

export const useChangePrivacySettings = ({
	inputSchema = [],
	defaultValues
}: {
	inputSchema?: InputSchema[];
	defaultValues?: Partial<IWithdrawConsentFormValues>;
}): {
	loading: boolean;
	methods: ReturnType<typeof useZodForm<IWithdrawConsentFormValues>>;
	withdrawConsent: ({password, close}: {password: string; close: () => void}) => Promise<void>;
	deleteAccount: ({password, close}: {password: string; close: () => void}) => Promise<void>;
} => {
	const {setErrors, resetErrors} = useError();
	const methods = useZodForm<IWithdrawConsentFormValues>({
		inputSchema,
		defaultValues
	});
	const loading = methods.formState.isSubmitting;

	const withdrawConsent = async ({password, close}: {password: string; close: () => void}): Promise<void> => {
		resetErrors();
		try {
			const encryptedPassword = await encryptPassword({password});
			await kbFetch(USER_SETTINGS_APIS.WITHDRAW_CONSENT, {
				method: 'PUT',
				payload: {
					undo: false,
					password: encryptedPassword
				}
			});
			await logout();
			close();
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	const deleteAccount = async ({password, close}: {password: string; close: () => void}): Promise<void> => {
		resetErrors();
		try {
			const encryptedPassword = await encryptPassword({password});
			await kbFetch(USER_SETTINGS_APIS.DELETE_ACCOUNT, {
				method: 'DELETE',
				payload: {
					password: encryptedPassword
				}
			});
			await logout();
			close();
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	return {
		loading,
		methods,
		withdrawConsent,
		deleteAccount
	};
};

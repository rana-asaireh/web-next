import {useState} from 'react';
import {useError} from '@bloovo/web-core/hooks';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {ACCOUNT_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {useCurrentUserContext} from '@providers/current-user-provider';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';

export const useChangeSecuritySettings = ({
	t
}: {
	t: ITranslateFunction;
}): {
	loading: boolean;
	error: Errors | null;
	enableMultiFactorAuthentication: () => Promise<Record<string, unknown> | undefined>;
	disableMultiFactorAuthentication: ({code}: {code: string}) => Promise<void>;
	verifyMultiFactorAuthentication: ({code, token}: {code: string; token: string}) => Promise<void>;
} => {
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const {userFullData} = useCurrentUserContext();
	const {mutate} = useKbFetch({
		url: CURRENT_USER_APIS.ME,
		shouldHitApi: false
	});
	const enableMultiFactorAuthentication = async (): Promise<Record<string, unknown> | undefined> => {
		if (!userFullData?._id) return undefined;
		resetErrors();
		setLoading(true);
		try {
			const data = (await kbFetch(ACCOUNT_SETTINGS_APIS.ENABLE_MULTI_FACTOR_AUTHENTICATION, {
				method: 'PUT',
				payload: {
					user: userFullData
				}
			})) as Record<string, unknown>;
			setLoading(false);

			return data;
		} catch (err) {
			setErrors(err as Errors);
			setLoading(false);
			throw err;
		}
	};

	const disableMultiFactorAuthentication = async ({code}: {code: string}): Promise<void> => {
		if (!userFullData?._id) return;
		resetErrors();
		setLoading(true);
		try {
			await kbFetch(ACCOUNT_SETTINGS_APIS.DISABLE_MULTI_FACTOR_AUTHENTICATION, {
				method: 'PUT',
				payload: {
					id: userFullData._id,
					code: code
				}
			});
			const translatedMessage = t('multi_factor_authentication_disabled_successfully');
			showSuccessToast({
				message: translatedMessage
			});
			// Refresh user data
			mutate?.();
			setLoading(false);
		} catch (err) {
			setErrors(err as Errors);
			setLoading(false);
		}
	};

	const verifyMultiFactorAuthentication = async ({code, token}: {code: string; token: string}): Promise<void> => {
		if (!userFullData?._id) return;
		resetErrors();
		setLoading(true);
		try {
			await kbFetch(ACCOUNT_SETTINGS_APIS.VERIFY_MULTI_FACTOR_AUTHENTICATION, {
				method: 'PUT',
				payload: {
					id: userFullData._id,
					code: code,
					token
				}
			});
			const translatedMessage = t('multi_factor_authentication_enabled_successfully');
			showSuccessToast({
				message: translatedMessage
			});
			// Refresh user data
			mutate?.();
			setLoading(false);
		} catch (err) {
			setErrors(err as Errors);
			setLoading(false);
			throw err;
		}
	};

	return {
		loading,
		error,
		enableMultiFactorAuthentication,
		disableMultiFactorAuthentication,
		verifyMultiFactorAuthentication
	};
};

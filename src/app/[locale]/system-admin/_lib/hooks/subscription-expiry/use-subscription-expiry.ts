import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {SUBSCRIPTION_EXPIRY_APIS} from '@system-admin/_lib/constants/apis';
import {ISubscriptionExpiryPayload} from '@system-admin/_lib/models/subscription-expiry.interface';
import {SETTINGS_API_LINKS} from '@settings/_lib/constants/api';

export const useSubscriptionExpiry = (): {
	isLoading: boolean;
	error: Errors | null;
	onSubmit: (payload: ISubscriptionExpiryPayload) => Promise<void>;
} => {
	const [isLoading, setIsLoading] = useState(false);
	const {setErrors, error, resetErrors} = useError();
	const t = useTranslations('subscription_expiry');

	const updateSubscriptionExpiry = async (payload: ISubscriptionExpiryPayload): Promise<void> => {
		await kbFetch(SUBSCRIPTION_EXPIRY_APIS.UPDATE_SUBSCRIPTION_EXPIRY, {
			method: 'PATCH',
			payload
		});
		await revalidateByBaseApiKeys({
			keysToRevalidate: [SETTINGS_API_LINKS.SETTINGS],
			revalidate: true
		});
	};

	const onSubmit = async (payload: ISubscriptionExpiryPayload): Promise<void> => {
		resetErrors();
		setIsLoading(true);
		try {
			await updateSubscriptionExpiry(payload);
			showSuccessToast({
				message: t('settings_updated_successfully')
			});
		} catch (submitError) {
			setErrors(submitError as Errors);
		} finally {
			setIsLoading(false);
		}
	};

	return {
		onSubmit,
		isLoading,
		error
	};
};

import {useError} from '@bloovo/web-core/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {PAYMENT_GATEWAY_API_LINKS} from '@settings/_lib/constants/api';
import {IMoyasarIntegrationRequiredFields} from '@settings/_lib/models/integrations.interface';
import {useTranslations} from 'next-intl';

export const useMoyasarSettingsForm = (): {onSubmit: (data: IMoyasarIntegrationRequiredFields) => Promise<void>} => {
	const {setErrors, resetErrors} = useError();
	const t = useTranslations('payment_gateway');

	const onSubmit = async (data: IMoyasarIntegrationRequiredFields): Promise<void> => {
		resetErrors();
		try {
			await kbFetch(PAYMENT_GATEWAY_API_LINKS.UPDATE_MOYASAR_SETTINGS, {
				method: 'PUT',
				payload: data
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [PAYMENT_GATEWAY_API_LINKS.GET_MOYASAR_SETTINGS]
			});
			showSuccessToast({
				message: t('moyasar_settings_updated_successfully')
			});
		} catch (error) {
			setErrors(error as Error);
		}
	};

	return {
		onSubmit
	};
};

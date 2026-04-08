import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {SMS_SETTINGS_APIS} from '@system-admin/_lib/constants/apis';
import {ISmsServiceProvider, ISmsSettingsPayload} from '@system-admin/_lib/models/sms-settings.interface';

export const useSmsSettingsForm = ({
	providers
}: {
	providers: ISmsServiceProvider[];
}): {onSubmit: (data: FieldValues) => Promise<void>} => {
	const t = useTranslations('sms_settings');
	const {setErrors} = useError();
	const {reValidateWebsiteSettings} = useWebsiteSettings();
	const providersById: Record<string, ISmsServiceProvider> = Object.fromEntries(
		(providers ?? []).map((provider) => [provider._id, provider])
	);

	const onSubmit = async (data: FieldValues): Promise<void> => {
		const serviceProviderId = data.sms_service_id;
		const requiredFieldKeys = Object.keys(providersById[serviceProviderId]?.required_fields ?? {});
		const sms_service_config = Object.fromEntries(
			requiredFieldKeys.map((requiredFieldKey) => [requiredFieldKey, data.sms_service_config[requiredFieldKey]])
		);
		const payload: ISmsSettingsPayload = {
			sms_enabled: !!data.sms_enabled?.includes('sms_enabled'),
			sms_service_id: serviceProviderId,
			sms_service_config
		};
		try {
			await kbFetch(SMS_SETTINGS_APIS.UPDATE_SMS_SETTINGS, {
				method: 'PATCH',
				payload
			});
		} catch (error) {
			setErrors(error as Error);
		}
		reValidateWebsiteSettings();
		revalidateByBaseApiKeys({
			keysToRevalidate: [SMS_SETTINGS_APIS.GET_SMS_PROVIDERS]
		});
		showSuccessToast({
			message: t('settings_updated_successfully')
		});
	};

	return {onSubmit};
};

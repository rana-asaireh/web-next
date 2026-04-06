import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {SMS_SETTINGS_APIS} from '@system-admin/_lib/constants/apis';
import {
	ISmsServiceProvider,
	ISmsSettingsFormValues,
	ISmsSettingsPayload
} from '@system-admin/_lib/models/system-admin.interface';
import {
	getConfigFieldKeysForProvider,
	getSmsSettingsProvidersById,
	isSmsFormEnabled
} from '@system-admin/_lib/utils/sms-settings-schema';

export const useSmsSettingsForm = ({
	providers
}: {
	providers: ISmsServiceProvider[];
}): {onSubmit: (data: FieldValues) => Promise<void>} => {
	const t = useTranslations('sms_settings');
	const {setErrors} = useError();
	const {reValidateWebsiteSettings} = useWebsiteSettings();
	const providersById = getSmsSettingsProvidersById(providers);

	const onSubmit = async (data: FieldValues): Promise<void> => {
		const values = data as ISmsSettingsFormValues;
		const sid = values.sms_service_id;
		const sms_service_config = Object.fromEntries(
			getConfigFieldKeysForProvider(providersById, sid).map((key) => [key, values.sms_service_config[key]])
		);
		const payload: ISmsSettingsPayload = {
			sms_enabled: isSmsFormEnabled(values.sms_enabled),
			sms_service_id: sid,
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

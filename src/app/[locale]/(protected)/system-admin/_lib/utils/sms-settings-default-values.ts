import {SMS_PROVIDER_FIELDS} from '@system-admin/_lib/constants/constants';
import {
	IGetSmsSettingsDefaultValuesArgs,
	ISmsSettingsFormValues
} from '@system-admin/_lib/models/sms-settings.interface';
import {SMS_ENABLED_CHECKBOX_VALUE} from '@system-admin/_lib/utils/sms-settings.schema';

const ALL_PROVIDER_CONFIG_KEYS = [...new Set(Object.values(SMS_PROVIDER_FIELDS).flat())];

export const getSmsSettingsDefaultValues = ({
	providers,
	activeSmsService
}: IGetSmsSettingsDefaultValuesArgs): ISmsSettingsFormValues => {
	const smsEnabled = activeSmsService?.enabled === true;
	const sms_service_id =
		smsEnabled && providers.some((provider) => provider._id === activeSmsService?._id) ? activeSmsService?._id : '';

	const sms_service_config = Object.fromEntries(
		ALL_PROVIDER_CONFIG_KEYS.map((key) => [key, activeSmsService?.required_fields?.[key] ?? ''])
	);

	return {
		sms_enabled: smsEnabled ? [SMS_ENABLED_CHECKBOX_VALUE] : [],
		sms_service_id,
		sms_service_config
	};
};

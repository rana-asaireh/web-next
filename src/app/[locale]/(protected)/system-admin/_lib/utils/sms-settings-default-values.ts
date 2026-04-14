import {SMS_PROVIDER_FIELDS} from '@system-admin/_lib/constants/constants';
import {
	IActiveSmsServiceResponse,
	ISmsServiceProvider,
	ISmsSettingsFormValues
} from '@system-admin/_lib/models/sms-settings.interface';
import {SMS_ENABLED_CHECKBOX_VALUE} from '@system-admin/_lib/utils/sms-settings.schema';

const ALL_PROVIDER_CONFIG_KEYS = [...new Set(Object.values(SMS_PROVIDER_FIELDS).flat())];

export const getSmsSettingsDefaultValues = ({
	providers,
	activeSmsService
}: {
	providers: ISmsServiceProvider[];
	activeSmsService?: IActiveSmsServiceResponse;
}): ISmsSettingsFormValues => {
	const smsEnabled = activeSmsService?.enabled === true;
	const activeServiceId = activeSmsService?._id ?? '';
	const serviceId =
		smsEnabled && providers.some((provider) => provider._id === activeServiceId) ? activeServiceId : '';

	const selectedProvider = serviceId ? providers.find((provider) => provider._id === serviceId) : undefined;

	const sms_service_config = Object.fromEntries(
		ALL_PROVIDER_CONFIG_KEYS.map((key) => [
			key,
			activeSmsService?.required_fields?.[key] ?? selectedProvider?.required_fields?.[key] ?? ''
		])
	);

	return {
		sms_enabled: smsEnabled ? [SMS_ENABLED_CHECKBOX_VALUE] : [],
		sms_service_id: serviceId,
		sms_service_config
	};
};

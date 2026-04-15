import {SmsServiceProviderName} from '@system-admin/_lib/models/sms-settings.interface';

export const SMS_SERVICE_PROVIDER = {
	TWILIO: 'twilio',
	UNIFONIC: 'unifonic'
} as const;

export const SMS_PROVIDER_FIELDS: Record<SmsServiceProviderName, string[]> = {
	[SMS_SERVICE_PROVIDER.TWILIO]: ['account_sid', 'auth_token', 'from_number'],
	[SMS_SERVICE_PROVIDER.UNIFONIC]: ['api_link', 'api_sid']
};

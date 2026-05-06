export const FIELD_CUSTOMIZATION_TYPES = {
	ALL_JOB: 'all_job',
	MY_JOB: 'my_job',
	CV: 'upload_cv'
};

export const CURRENCY_EXCHANGE = {
	MIN_RATE: 0.00000001,
	MAX_RATE: 10000000,
	RATE_STEP: 1
};
import {SmsServiceProviderName} from '@system-admin/_lib/models/sms-settings.interface';

export const SMS_SERVICE_PROVIDER = {
	TWILIO: 'twilio',
	UNIFONIC: 'unifonic'
} as const;

export const SMS_PROVIDER_FIELDS: Record<SmsServiceProviderName, string[]> = {
	[SMS_SERVICE_PROVIDER.TWILIO]: ['account_sid', 'auth_token', 'from_number'],
	[SMS_SERVICE_PROVIDER.UNIFONIC]: ['api_sid', 'api_link']
};
export const EMAIL_LOG_STATUS = {
	PENDING: 'pending',
	FAILED: 'failed',
	DELIVERED: 'delivered',
	CANCELLED: 'cancelled'
};

import {InputSchema} from '@bloovo/web-core/ui';
import {SmsServiceProviderName} from '@system-admin/_lib/models/sms-settings.interface';

export const toSmsServiceProviderName = (value: unknown): SmsServiceProviderName | null => {
	const key = `${value ?? ''}`.toLowerCase();

	return key === 'twilio' || key === 'unifonic' ? (key as SmsServiceProviderName) : null;
};

export const buildSmsProviderRequiredFieldsTemplate = (
	requiredFields: Record<string, string> | undefined
): Record<string, string> => {
	return Object.fromEntries(
		Object.entries(requiredFields ?? {}).map(([fieldKey, fieldValue]) => [fieldKey, fieldValue ?? ''])
	);
};

export const withDisabled = (schemas: InputSchema[], disabled: boolean): InputSchema[] =>
	schemas.map((schema) => ({...schema, disabled}));

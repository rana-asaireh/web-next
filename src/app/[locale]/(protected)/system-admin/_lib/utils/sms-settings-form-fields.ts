import {InputSchema} from '@bloovo/web-core/ui';
import {SMS_ENABLED_CHECKBOX_VALUE} from '@locale/(protected)/system-admin/_lib/utils/sms-settings.schema';
import {
	IApplySmsEnabledFromInputValueArgs,
	IWithDisabledArgs,
	SmsServiceProviderName
} from '@system-admin/_lib/models/sms-settings.interface';

export const toSmsServiceProviderName = (value?: string | null): SmsServiceProviderName | null => {
	const key = (value ?? '').toLowerCase();

	return key === 'twilio' || key === 'unifonic' ? (key as SmsServiceProviderName) : null;
};

export const buildSmsProviderRequiredFieldsTemplate = (
	requiredFields: Record<string, string> | undefined
): Record<string, string> => {
	return Object.fromEntries(
		Object.entries(requiredFields ?? {}).map(([fieldKey, fieldValue]) => [fieldKey, fieldValue ?? ''])
	);
};

export const withDisabled = ({schemas, disabled}: IWithDisabledArgs): InputSchema[] =>
	schemas.map((schema) => ({...schema, disabled}));

export const applySmsEnabledFromInputValue = ({
	inputValue,
	applySmsEnabledState
}: IApplySmsEnabledFromInputValueArgs): void => {
	const nextEnabled = !!(inputValue as string[] | undefined)?.includes(SMS_ENABLED_CHECKBOX_VALUE);
	applySmsEnabledState(nextEnabled);
};

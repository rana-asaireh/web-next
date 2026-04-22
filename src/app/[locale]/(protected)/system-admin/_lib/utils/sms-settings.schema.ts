import {INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {SMS_PROVIDER_FIELDS} from '@system-admin/_lib/constants/constants';
import {
	IGetSmsSettingsDefaultValuesArgs,
	ISmsServiceProvider,
	ISmsSettingsFormValues,
	IWithDisabledArgs,
	SmsServiceProviderName
} from '@system-admin/_lib/models/sms-settings.interface';

export const SMS_ENABLED_CHECKBOX_VALUE = 'sms_enabled';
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

export const toSmsServiceProviderName = (value?: string | null): SmsServiceProviderName | null => {
	const key = (value ?? '').toLowerCase();

	return key ? (key as SmsServiceProviderName) : null;
};

export const buildSmsProviderRequiredFieldsTemplate = (
	requiredFields: Record<string, string> | undefined
): Record<string, string> =>
	Object.fromEntries(
		Object.entries(requiredFields ?? {}).map(([fieldKey, fieldValue]) => [fieldKey, fieldValue ?? ''])
	);

export const withDisabled = ({schemas, disabled}: IWithDisabledArgs): InputSchema[] =>
	schemas.map((schema) => ({...schema, disabled}));

const isSmsFormEnabled = (smsEnabledValues: string[] | undefined): boolean => !!smsEnabledValues?.length;

const buildSmsConfigFieldSchema = ({
	fieldKey,
	t,
	providers,
	providerName
}: {
	fieldKey: string;
	t: ITranslateFunction;
	providers: ISmsServiceProvider[];
	providerName: SmsServiceProviderName;
}): InputSchema => {
	const providersById: Record<string, ISmsServiceProvider> = Object.fromEntries(
		(providers ?? []).map((provider) => [provider._id, provider])
	);
	const label = t(fieldKey);

	return {
		name: `sms_service_config.${fieldKey}`,
		label,
		inputType: INPUT_TYPE.TEXT,
		placeholder: label,
		validations: [
			{
				dependsOn: ['sms_enabled', 'sms_service_id'],
				rule: VALIDATION_RULES.CONDITIONAL_VALIDATION,
				conditionalValidation: ({formData}: {formData: Record<string, string[]>}) => {
					const serviceProviderId = `${formData?.sms_service_id}`;
					const selectedProviderNameFromApi = `${providersById[serviceProviderId]?.name ?? ''}`.toLowerCase();

					return {
						isRequired:
							isSmsFormEnabled(formData?.sms_enabled) &&
							selectedProviderNameFromApi === providerName &&
							SMS_PROVIDER_FIELDS[providerName].includes(fieldKey)
					};
				}
			}
		]
	};
};

export const getSmsProviderConfigSchemas = ({
	t,
	providers
}: {
	t: ITranslateFunction;
	providers: ISmsServiceProvider[];
}): Record<SmsServiceProviderName, InputSchema[]> => ({
	twilio: SMS_PROVIDER_FIELDS.twilio.map((fieldKey) =>
		buildSmsConfigFieldSchema({
			fieldKey,
			t,
			providers,
			providerName: 'twilio'
		})
	),
	unifonic: SMS_PROVIDER_FIELDS.unifonic.map((fieldKey) =>
		buildSmsConfigFieldSchema({
			fieldKey,
			t,
			providers,
			providerName: 'unifonic'
		})
	)
});

export const getSmsSettingsInputSchema = ({
	t,
	providers
}: {
	t: ITranslateFunction;
	providers: ISmsServiceProvider[];
}): InputSchema[] => {
	const providerOptions = (providers ?? []).map(({name, _id}) => ({
		label: name,
		value: _id,
		id: _id
	}));

	return [
		{
			name: 'sms_enabled',
			inputType: INPUT_TYPE.CHECKBOX,
			size: 'sm',
			radius: 'xs',
			options: [
				{
					id: SMS_ENABLED_CHECKBOX_VALUE,
					label: t('sms_enabled'),
					value: SMS_ENABLED_CHECKBOX_VALUE
				}
			]
		},
		{
			name: 'sms_service_id',
			label: t('sms_service_provider'),
			inputType: INPUT_TYPE.DROPDOWN,
			placeholder: t('select'),
			SWRConfig,
			searchable: true,
			clearable: false,
			options: () => providerOptions,
			validations: [
				{
					dependsOn: ['sms_enabled'],
					rule: VALIDATION_RULES.CONDITIONAL_VALIDATION,
					conditionalValidation: ({formData}: {formData: Record<string, string[]>}) => ({
						isRequired: isSmsFormEnabled(formData?.sms_enabled)
					})
				}
			]
		}
	];
};

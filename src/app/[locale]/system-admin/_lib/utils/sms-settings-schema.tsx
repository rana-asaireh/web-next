'use client';

import {INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {
	ISmsServiceProvider,
	IActiveSmsServiceResponse,
	ISmsSettingsFormValues
} from '@system-admin/_lib/models/sms-settings.interface';

const SMS_ENABLED_CHECKBOX_VALUE = 'sms_enabled';
const isSmsFormEnabled = (smsEnabledValues: string[]): boolean =>
	!!smsEnabledValues.includes(SMS_ENABLED_CHECKBOX_VALUE);
const getUniqueSmsConfigFieldKeys = (providers: ISmsServiceProvider[]): string[] => [
	...new Set(providers.flatMap((provider) => Object.keys(provider.required_fields ?? {})))
];

export const getSmsSettingsDefaultValues = ({
	providers,
	activeSmsService
}: {
	providers: ISmsServiceProvider[];
	activeSmsService?: IActiveSmsServiceResponse;
}): ISmsSettingsFormValues => {
	const baseServiceId = providers[0]?._id ?? '';
	const allConfigFieldKeys = getUniqueSmsConfigFieldKeys(providers);
	const serviceIdFromApi = activeSmsService?._id;
	const smsEnabledActive = activeSmsService?.enabled === true;
	// When SMS is disabled, show the dropdown with no selection on initial render.
	const serviceId = smsEnabledActive
		? providers.some((provider) => provider._id === serviceIdFromApi)
			? (serviceIdFromApi ?? '')
			: baseServiceId
		: '';
	const selectedProvider = serviceId ? providers.find((provider) => provider._id === serviceId) : undefined;
	const sms_service_config = Object.fromEntries(
		allConfigFieldKeys.map((configFieldKey) => {
			const activeConfigFieldKey = activeSmsService?.required_fields?.[configFieldKey] ?? '';
			const providerConfigFieldKey = selectedProvider?.required_fields?.[configFieldKey] ?? '';

			return [configFieldKey, activeConfigFieldKey || providerConfigFieldKey];
		})
	);

	return {
		sms_enabled: smsEnabledActive ? [SMS_ENABLED_CHECKBOX_VALUE] : [],
		sms_service_id: serviceId,
		sms_service_config
	};
};

export const mapSmsConfigFieldToInputSchema = ({
	fieldKey,
	t,
	providers
}: {
	fieldKey: string;
	t: ITranslateFunction;
	providers: ISmsServiceProvider[];
}): InputSchema => {
	const providersById: Record<string, ISmsServiceProvider> = Object.fromEntries(
		(providers ?? []).map((provider) => [provider._id, provider])
	);
	const label = t(fieldKey);

	return {
		name: `sms_service_config.${fieldKey}`,
		label,
		inputType: INPUT_TYPE.TEXT,
		placeholder: t('enter'),
		validations: [
			{
				dependsOn: ['sms_enabled', 'sms_service_id'],
				rule: VALIDATION_RULES.CONDITIONAL_VALIDATION,
				conditionalValidation: ({formData}: {formData: Record<string, string[]>}) => {
					const serviceProviderId = `${formData?.sms_service_id}`;

					return {
						isRequired:
							isSmsFormEnabled(formData?.sms_enabled) &&
							Object.keys(providersById[serviceProviderId]?.required_fields ?? {}).includes(fieldKey)
					};
				}
			}
		]
	};
};

export const generateSmsSettingsInputSchema = ({
	t,
	providers
}: {
	t: ITranslateFunction;
	providers: ISmsServiceProvider[];
}): InputSchema[] => {
	const providerOptions = (providers ?? []).map((provider) => ({
		label: provider.name,
		value: provider._id,
		id: provider._id
	}));
	const uniqueConfigKeys = getUniqueSmsConfigFieldKeys(providers ?? []);

	return [
		{
			name: 'sms_enabled',
			inputType: INPUT_TYPE.CHECKBOX,
			size: 'sm',
			radius: 'xs',
			options: [{id: SMS_ENABLED_CHECKBOX_VALUE, label: t('sms_enabled'), value: SMS_ENABLED_CHECKBOX_VALUE}]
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
		},
		...uniqueConfigKeys.map((fieldKey) =>
			mapSmsConfigFieldToInputSchema({
				fieldKey,
				providers,
				t
			})
		)
	];
};

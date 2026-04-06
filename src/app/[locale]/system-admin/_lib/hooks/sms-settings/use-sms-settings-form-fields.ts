import {useWatch} from 'react-hook-form';
import {useLocale, useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {SMS_SETTINGS_APIS} from '@system-admin/_lib/constants/apis';
import {
	IUseSmsSettingsFormFieldsProps,
	IUseSmsSettingsFormFieldsReturn,
	ISmsServiceProvider,
	ISmsSettingsFormValues
} from '@system-admin/_lib/models/system-admin.interface';
import {
	buildSmsServiceConfigTemplate,
	getConfigFieldKeysForProvider,
	getSmsConfigFieldInputType,
	getSmsConfigFieldPlaceholder,
	getSmsSettingsProvidersById,
	getUniqueSmsConfigFieldKeys,
	isSmsFormEnabled,
	resolveSmsConfigFieldLabel
} from '@system-admin/_lib/utils/sms-settings-schema';
import {useSmsSettingsForm} from '@system-admin/_lib/hooks/sms-settings/use-sms-settings';

export const useSmsSettingsFormFields = ({
	inputSchema,
	defaultValues
}: IUseSmsSettingsFormFieldsProps): IUseSmsSettingsFormFieldsReturn => {
	const t = useTranslations('sms_settings');
	const locale = useLocale();
	const {data: providersData} = useKbFetch<ISmsServiceProvider[]>({
		url: SMS_SETTINGS_APIS.GET_SMS_PROVIDERS
	});
	const providers: ISmsServiceProvider[] = providersData ?? [];
	const methods = useZodForm<ISmsSettingsFormValues>({
		inputSchema,
		defaultValues,
		validateDependencyFields: true,
		shouldUnregister: false
	});
	const {setValue, control, handleSubmit, formState} = methods;
	const {onSubmit} = useSmsSettingsForm({providers});
	const smsEnabledValues = useWatch({control, name: 'sms_enabled'});
	const smsEnabled = isSmsFormEnabled(smsEnabledValues);
	const serviceId = useWatch({control, name: 'sms_service_id'});
	const providersById = getSmsSettingsProvidersById(providers);
	const selectedProvider = providersById[serviceId];
	const selectedProviderConfigKeys = getConfigFieldKeysForProvider(providersById, serviceId);
	const fieldsLocked = !smsEnabled;

	const applyProviderConfigTemplate = (sid: string): void => {
		const byId = getSmsSettingsProvidersById(providers);
		const template = buildSmsServiceConfigTemplate(byId[sid]);
		const next = Object.fromEntries(getUniqueSmsConfigFieldKeys(providers).map((key) => [key, template[key]]));
		setValue('sms_service_config', next, {shouldValidate: false});
	};

	const [first, ...restAfterEnabled] = inputSchema;
	const enabledField = first;
	const serviceDropdownField = restAfterEnabled.find((field) => field.name === 'sms_service_id');
	const visibleConfigSchemas = restAfterEnabled.filter((field) => {
		const configKey = field.name.replace('sms_service_config.', '');

		return field.name.startsWith('sms_service_config.') && selectedProviderConfigKeys.includes(configKey);
	});

	const configFieldSchemas = visibleConfigSchemas.map((field) => {
		const configKey = field.name.replace('sms_service_config.', '');
		const definition = selectedProvider?.required_fields?.[configKey];

		return {
			...field,
			inputType: getSmsConfigFieldInputType(definition),
			label: resolveSmsConfigFieldLabel({
				fieldKey: configKey,
				provider: selectedProvider,
				t,
				locale
			}),
			placeholder: getSmsConfigFieldPlaceholder(definition, t('enter')),
			disabled: fieldsLocked
		};
	});

	return {
		methods,
		handleSubmit,
		formState,
		onSubmit,
		enabledField,
		serviceDropdownField,
		configFieldSchemas,
		fieldsLocked,
		applyProviderConfigTemplate
	};
};

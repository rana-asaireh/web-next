import {useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {SMS_SETTINGS_APIS} from '@system-admin/_lib/constants/apis';
import {
	IUseSmsSettingsFormFieldsProps,
	IUseSmsSettingsFormFieldsReturn,
	ISmsServiceProvider,
	ISmsSettingsFormValues
} from '@system-admin/_lib/models/sms-settings.interface';
import {mapSmsConfigFieldToInputSchema} from '@system-admin/_lib/utils/sms-settings-schema';
import {useSmsSettingsForm} from '@system-admin/_lib/hooks/sms-settings/use-sms-settings';

export const useSmsSettingsFormFields = ({
	inputSchema,
	defaultValues
}: IUseSmsSettingsFormFieldsProps): IUseSmsSettingsFormFieldsReturn => {
	const t = useTranslations('sms_settings');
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
	const smsEnabled = !!smsEnabledValues.includes('sms_enabled');
	const serviceId = useWatch({control, name: 'sms_service_id'});
	const providersById: Record<string, ISmsServiceProvider> = Object.fromEntries(
		(providers ?? []).map((provider) => [provider._id, provider])
	);
	const selectedProvider = providersById[serviceId];
	const selectedProviderConfigKeys = Object.keys(selectedProvider?.required_fields ?? {});
	const fieldsLocked = !smsEnabled;

	const applyProviderConfigTemplate = (serviceProviderId: string): void => {
		const template = Object.fromEntries(
			Object.entries(providersById[serviceProviderId]?.required_fields ?? {}).map(([fieldKey, fieldValue]) => {
				if (fieldValue == null) return [fieldKey, ''];

				return [fieldKey, fieldValue];
			})
		);
		// keep existing keys but refresh required ones
		const current = methods.getValues('sms_service_config');
		const next = {...current, ...template};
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
		const schema = mapSmsConfigFieldToInputSchema({
			fieldKey: configKey,
			providers,
			t
		});

		return {
			...schema,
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

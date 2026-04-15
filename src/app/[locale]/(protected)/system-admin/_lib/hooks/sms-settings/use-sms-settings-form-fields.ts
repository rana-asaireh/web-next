import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	IUseSmsSettingsFormFieldsProps,
	IUseSmsSettingsFormFieldsReturn,
	ISmsSettingsFormValues
} from '@system-admin/_lib/models/sms-settings.interface';
import {getSmsProviderConfigSchemas} from '@system-admin/_lib/utils/sms-settings.schema';
import {
	buildSmsProviderRequiredFieldsTemplate,
	toSmsServiceProviderName,
	withDisabled
} from '@system-admin/_lib/utils/sms-settings-form-fields';

export const useSmsSettingsFormFields = ({
	inputSchema,
	defaultValues,
	providers
}: IUseSmsSettingsFormFieldsProps): IUseSmsSettingsFormFieldsReturn => {
	const t = useTranslations('sms_settings');
	const [smsEnabled, setSmsEnabled] = useState(() => !!defaultValues.sms_enabled?.includes('sms_enabled'));
	const [serviceId, setServiceId] = useState(() => defaultValues.sms_service_id ?? '');
	const fieldsLocked = !smsEnabled;
	const selectedProviderName = toSmsServiceProviderName(
		providers.find((provider) => provider._id === serviceId)?.name
	);
	const {twilio: twilioBaseSchemas, unifonic: unifonicBaseSchemas} = getSmsProviderConfigSchemas({t, providers});

	const methods = useZodForm<ISmsSettingsFormValues>({
		inputSchema: [...inputSchema, ...twilioBaseSchemas, ...unifonicBaseSchemas],
		defaultValues,
		validateDependencyFields: true,
		shouldUnregister: false
	});
	const {setValue, formState} = methods;

	const applyProviderConfigTemplate = (serviceProviderId: string): void => {
		setServiceId(serviceProviderId);
		const requiredFields = providers.find((provider) => provider._id === serviceProviderId)?.required_fields;
		const template = buildSmsProviderRequiredFieldsTemplate(requiredFields);

		setValue(
			'sms_service_config',
			{...methods.getValues('sms_service_config'), ...template},
			{shouldValidate: false}
		);
	};
	const applySmsEnabledState = (enabled: boolean): void => {
		setSmsEnabled(enabled);
	};

	const [enabledField, ...restFields] = inputSchema;
	const serviceDropdownField = restFields.find((field) => field.name === 'sms_service_id');
	const twilioFieldSchemas = withDisabled({schemas: twilioBaseSchemas, disabled: fieldsLocked});
	const unifonicFieldSchemas = withDisabled({schemas: unifonicBaseSchemas, disabled: fieldsLocked});

	return {
		methods,
		formState,
		enabledField,
		serviceDropdownField,
		selectedProviderName,
		twilioFieldSchemas,
		unifonicFieldSchemas,
		fieldsLocked,
		applyProviderConfigTemplate,
		applySmsEnabledState
	};
};

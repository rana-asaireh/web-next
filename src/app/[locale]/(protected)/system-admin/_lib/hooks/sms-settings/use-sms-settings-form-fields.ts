import {useTranslations} from 'next-intl';
import {useWatch} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	IUseSmsSettingsFormFieldsProps,
	IUseSmsSettingsFormFieldsReturn,
	ISmsSettingsFormValues,
	SmsServiceProviderName
} from '@system-admin/_lib/models/sms-settings.interface';
import {
	buildSmsProviderRequiredFieldsTemplate,
	toSmsServiceProviderName,
	withDisabled,
	getSmsProviderConfigSchemas
} from '@system-admin/_lib/utils/sms-settings.schema';

export const useSmsSettingsFormFields = ({
	inputSchema,
	defaultValues,
	providers
}: IUseSmsSettingsFormFieldsProps): IUseSmsSettingsFormFieldsReturn => {
	const t = useTranslations('sms_settings');
	const {twilio: twilioBaseSchemas, unifonic: unifonicBaseSchemas} = getSmsProviderConfigSchemas({t, providers});

	const methods = useZodForm<ISmsSettingsFormValues>({
		inputSchema: [...inputSchema, ...twilioBaseSchemas, ...unifonicBaseSchemas],
		defaultValues,
		validateDependencyFields: true,
		shouldUnregister: false
	});
	const {setValue, formState, control} = methods;
	const smsEnabledValues = useWatch({control, name: 'sms_enabled', defaultValue: defaultValues.sms_enabled});
	const smsEnabled = !!smsEnabledValues?.length;
	const serviceId = useWatch({control, name: 'sms_service_id'});
	const selectedProviderName = toSmsServiceProviderName(
		providers.find((provider) => provider._id === serviceId)?.name
	) as SmsServiceProviderName;

	const applyProviderConfigTemplate = (serviceProviderId: string): void => {
		setValue('sms_service_id', serviceProviderId, {shouldValidate: false, shouldDirty: true});
		const requiredFields = providers.find((provider) => provider._id === serviceProviderId)?.required_fields;
		const template = buildSmsProviderRequiredFieldsTemplate(requiredFields);
		setValue(
			'sms_service_config',
			{...methods.getValues('sms_service_config'), ...template},
			{shouldValidate: false}
		);
	};
	const [enabledField, ...restFields] = inputSchema;
	const serviceDropdownField = restFields.find((field) => field.name === 'sms_service_id');
	const [twilioFieldSchemas, unifonicFieldSchemas] = [twilioBaseSchemas, unifonicBaseSchemas].map((schemas) =>
		withDisabled({schemas, disabled: !smsEnabled})
	);

	return {
		methods,
		formState,
		enabledField,
		serviceDropdownField,
		selectedProviderName,
		twilioFieldSchemas,
		unifonicFieldSchemas,
		smsEnabled,
		applyProviderConfigTemplate
	};
};

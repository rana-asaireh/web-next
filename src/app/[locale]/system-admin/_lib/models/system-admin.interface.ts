import {FieldValues, UseFormReturn} from 'react-hook-form';
import {InputSchema} from '@bloovo/web-core/ui';

export interface ISmsFieldDefinition {
	type?: string;
	input_type?: string;
	inputType?: string;
	placeholder?: string;
	default?: string;
	value?: string;
	label?: string;
	label_ar?: string;
	label_en?: string;
	title?: string;
	readable_title?: string;
	display_name?: string;
	name?: string;
	translations?: Record<string, string>;
}

export interface ISmsServiceProvider {
	_id: string;
	name: string;
	required_fields: Record<string, string | ISmsFieldDefinition>;
	service_provider_group?: string;
	enabled?: boolean;
}

export interface ISmsSettingsPayload {
	sms_enabled: boolean;
	sms_service_id: string;
	sms_service_config: Record<string, string>;
}

export interface ISmsSettingsFormValues extends Omit<ISmsSettingsPayload, 'sms_enabled'> {
	sms_enabled: string[];
}

export interface IUseSmsSettingsPrepareFormDataReturn extends IUseSmsSettingsFormFieldsProps {
	isLoading: boolean;
}

export interface IUseSmsSettingsFormFieldsProps {
	inputSchema: InputSchema[];
	defaultValues: ISmsSettingsFormValues;
}

export interface IUseSmsSettingsFormFieldsReturn {
	methods: UseFormReturn<ISmsSettingsFormValues>;
	handleSubmit: UseFormReturn<ISmsSettingsFormValues>['handleSubmit'];
	formState: UseFormReturn<ISmsSettingsFormValues>['formState'];
	onSubmit: (data: FieldValues) => Promise<void>;
	enabledField: InputSchema;
	serviceDropdownField: InputSchema | undefined;
	configFieldSchemas: InputSchema[];
	fieldsLocked: boolean;
	applyProviderConfigTemplate: (serviceId: string) => void;
}

export interface ISmsSettingsFormFieldsProps {
	enabledField: InputSchema;
	serviceDropdownField: InputSchema | undefined;
	configFieldSchemas: InputSchema[];
	fieldsLocked: boolean;
	onProviderChange: (serviceId: string) => void;
	submitLabel: string;
	isSubmitting: boolean;
}

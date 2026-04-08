import {FieldValues, UseFormReturn} from 'react-hook-form';
import {InputSchema} from '@bloovo/web-core/ui';

export interface ISmsServiceProvider {
	_id: string;
	name: string;
	required_fields: Record<string, string>;
	service_provider_group?: string;
	enabled?: boolean;
}

export interface IActiveSmsServiceResponse extends ISmsServiceProvider {
	sms_enabled?: boolean;
	created_at: string;
	updated_at: string;
	created_by?: {at: string};
	updated_by?: {at: string};
	__v?: number;
	sms_service_id: string;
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

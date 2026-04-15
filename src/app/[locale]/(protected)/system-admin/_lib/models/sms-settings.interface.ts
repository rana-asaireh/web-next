import {UseFormReturn} from 'react-hook-form';
import {InputSchema} from '@bloovo/web-core/ui';
import {ValuesTypes} from '@bloovo/web-core/ui';

export interface ISmsServiceProvider {
	_id: string;
	name: string;
	required_fields: Record<string, string>;
	service_provider_group?: string;
	enabled?: boolean;
}

export type SmsServiceProviderName = 'twilio' | 'unifonic';

export interface IActiveSmsServiceResponse extends ISmsServiceProvider {
	sms_enabled?: boolean;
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
	providers: ISmsServiceProvider[];
}

export interface IUseSmsSettingsFormFieldsReturn {
	methods: UseFormReturn<ISmsSettingsFormValues>;
	formState: UseFormReturn<ISmsSettingsFormValues>['formState'];
	enabledField: InputSchema;
	serviceDropdownField: InputSchema | undefined;
	selectedProviderName: SmsServiceProviderName | null;
	twilioFieldSchemas: InputSchema[];
	unifonicFieldSchemas: InputSchema[];
	fieldsLocked: boolean;
	applyProviderConfigTemplate: (serviceId: string) => void;
	applySmsEnabledState: (enabled: boolean) => void;
}

export interface ISmsProviderFieldsRendererProps {
	providerName: SmsServiceProviderName | null;
	schemasByProvider: Record<SmsServiceProviderName, InputSchema[]>;
}

export interface IApplySmsEnabledState {
	(enabled: boolean): void;
}

export interface IApplySmsEnabledFromInputValueArgs {
	inputValue?: ValuesTypes;
	applySmsEnabledState: IApplySmsEnabledState;
}

export interface IWithDisabledArgs {
	schemas: InputSchema[];
	disabled: boolean;
}

export interface IGetSmsSettingsDefaultValuesArgs {
	providers: ISmsServiceProvider[];
	activeSmsService?: IActiveSmsServiceResponse;
}

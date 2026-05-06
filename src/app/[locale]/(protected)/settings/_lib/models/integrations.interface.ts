export interface IIntegrationSettings<T> {
	name: string;
	enabled: boolean;
	service_provider_group: string;
	required_fields: T;
}

export interface IMoyasarIntegrationRequiredFields {
	publishable_key: string;
	secret_key: string;
	secret_token: string;
}

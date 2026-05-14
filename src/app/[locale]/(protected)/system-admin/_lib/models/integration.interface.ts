import {UseFormReturn} from 'react-hook-form';
import {Errors} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export interface IIntegrationSettingsUpdatePayload {
	msteams_enabled?: boolean;
	msteams_authority?: string;
	msteams_api_link?: string;
	msteams_client_id?: string;
	power_bi_enabled?: boolean;
	power_bi_api_key?: string;
	zoom_enabled?: boolean;
	zoom_api_link?: string;
	zoom_client_id?: string;
	zoom_client_secret?: string;
	google_meet_enabled?: boolean;
	google_meet_client_id?: string;
	google_meet_client_secret?: string;
	microsoft_enabled?: boolean;
	microsoft_api_link?: string;
	microsoft_client_id?: string;
	microsoft_scope?: string;
	microsoft_client_secret?: string;
	microsoft_send_interview_time?: string;
	inviews_enabled?: boolean;
	inviews_api_link?: string;
	inviews_public_link?: string;
	inviews_secret_key?: string;
	shl_enabled?: boolean;
	shl_api_link?: string;
	shl_code?: string;
	shl_password?: string;
	shl_pushback_base_url?: string;
	webex_enabled?: boolean;
	webex_api_link?: string;
	webex_client_id?: string;
	webex_client_secret?: string;
	webex_scope?: string;
	linkedin_job_posting_enabled?: boolean;
	linkedin_job_posting_company_id?: string;
	linkedin_job_posting_url?: string;
	groq_ai_cv_parser?: {required_fields: {api_link?: string; api_key?: string}};
	switch_exchange_currency_to_automatic_mode?: boolean;
	currency_exchange_url?: string;
	currency_exchange_key?: string;
}

export interface IIntegrationSettingsFormValues extends Omit<IIntegrationSettingsUpdatePayload, 'groq_ai_cv_parser'> {
	groq_api_link?: string;
	groq_api_key?: string;
}

export interface IUseIntegrationSettingsFormReturn {
	methods: UseFormReturn<IIntegrationSettingsFormValues>;
	loading: boolean;
	error: Errors | null;
	handleUpdateIntegrationSettings: (values: IIntegrationSettingsFormValues) => Promise<void>;
	regeneratePowerBiApiKey: () => Promise<void>;
	isRegeneratingPowerBiKey: boolean;
	powerBiEnabled: boolean;
	msTeamsFieldSchemas: InputSchema[];
	powerBiFieldSchemas: InputSchema[];
	zoomFieldSchemas: InputSchema[];
	googleMeetFieldSchemas: InputSchema[];
	microsoftFieldSchemas: InputSchema[];
	inviewsFieldSchemas: InputSchema[];
	shlFieldSchemas: InputSchema[];
	webexFieldSchemas: InputSchema[];
	linkedinFieldSchemas: InputSchema[];
	currencyExchangeFieldSchemas: InputSchema[];
}

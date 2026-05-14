import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch, removeEmptyFields, showSuccessToast} from '@bloovo/web-core/utils';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {WEBSITE_SETTINGS_APIS} from '@system-admin/_lib/constants/apis';
import {
	IIntegrationSettingsFormValues,
	IIntegrationSettingsUpdatePayload,
	IUseIntegrationSettingsFormReturn
} from '@system-admin/_lib/models/integration.interface';
import {
	getCurrencyExchangeSchema,
	getGoogleMeetSchema,
	getGroqSchema,
	getInviewsSchema,
	getLinkedinSchema,
	getMicrosoftSchema,
	getMsTeamsSchema,
	getPowerBiSchema,
	getShlSchema,
	getWebexSchema,
	getZoomSchema,
	withDisabled
} from '@system-admin/_lib/utils/integration-settings';

export const useIntegrationSettingsForm = (): IUseIntegrationSettingsFormReturn => {
	const t = useTranslations('website_settings');
	const {error, setErrors, resetErrors} = useError();
	const {settings} = useWebsiteSettings();
	const [isRegeneratingPowerBiKey, setIsRegeneratingPowerBiKey] = useState(false);
	const msTeamsSchema = getMsTeamsSchema({t});
	const powerBiSchema = getPowerBiSchema({t});
	const zoomSchema = getZoomSchema({t});
	const googleMeetSchema = getGoogleMeetSchema({t});
	const microsoftSchema = getMicrosoftSchema({t});
	const inviewsSchema = getInviewsSchema({t});
	const shlSchema = getShlSchema({t});
	const webexSchema = getWebexSchema({t});
	const linkedinSchema = getLinkedinSchema({t});
	const groqSchema = getGroqSchema({t});
	const currencyExchangeSchema = getCurrencyExchangeSchema({t});

	const getDefaultValues = (): IIntegrationSettingsFormValues => {
		const {
			msteams_settings,
			zoom_settings,
			power_bi_settings,
			google_meet_settings,
			microsoft_settings,
			inviews_settings,
			shl_settings,
			webex_settings,
			linkedin_job_posting_settings,
			groq_ai_cv_parser,
			switch_exchange_currency_to_automatic_mode,
			currency_exchange_url,
			currency_exchange_key
		} = settings ?? {};
		const msteams = (msteams_settings as {required_fields?: Record<string, string>})?.required_fields ?? {};
		const zoom = (zoom_settings as {required_fields?: Record<string, string>})?.required_fields ?? {};
		const powerBi = (power_bi_settings as {required_fields?: Record<string, string>})?.required_fields ?? {};
		const googleMeet = (google_meet_settings as {required_fields?: Record<string, string>})?.required_fields ?? {};
		const microsoft = (microsoft_settings as {required_fields?: Record<string, string>})?.required_fields ?? {};
		const inviews = (inviews_settings as {required_fields?: Record<string, string>})?.required_fields ?? {};
		const shl = (shl_settings as {required_fields?: Record<string, string>})?.required_fields ?? {};
		const webex = (webex_settings as {required_fields?: Record<string, string>})?.required_fields ?? {};
		const linkedin =
			(linkedin_job_posting_settings as {required_fields?: Record<string, string>})?.required_fields ?? {};
		const groq = (groq_ai_cv_parser as {required_fields?: Record<string, string>})?.required_fields ?? {};

		const formData = {
			msteams_enabled: !!msteams_settings?.enabled,
			msteams_authority: msteams.authority,
			msteams_api_link: msteams.api_link,
			msteams_client_id: msteams.client_id,
			power_bi_enabled: !!power_bi_settings?.enabled,
			power_bi_api_key: powerBi.api_key,
			zoom_enabled: !!zoom_settings?.enabled,
			zoom_api_link: zoom.api_link,
			zoom_client_id: zoom.client_id,
			zoom_client_secret: zoom.client_secret,
			google_meet_enabled: !!google_meet_settings?.enabled,
			google_meet_client_id: googleMeet.client_id,
			google_meet_client_secret: googleMeet.client_secret,
			microsoft_enabled: !!microsoft_settings?.enabled,
			microsoft_api_link: microsoft.api_link,
			microsoft_client_id: microsoft.client_id,
			microsoft_scope: microsoft.scope,
			microsoft_client_secret: microsoft.client_secret,
			microsoft_send_interview_time: microsoft.send_interview_time,
			inviews_enabled: !!inviews_settings?.enabled,
			inviews_api_link: inviews.api_link,
			inviews_public_link: inviews.public_link,
			inviews_secret_key: inviews.secret_key,
			shl_enabled: !!shl_settings?.enabled,
			shl_api_link: shl.api_link,
			shl_code: shl.code,
			shl_password: shl.password,
			shl_pushback_base_url: shl.pushback_base_url,
			webex_enabled: !!webex_settings?.enabled,
			webex_api_link: webex.api_link,
			webex_client_id: webex.client_id,
			webex_client_secret: webex.client_secret,
			webex_scope: webex.scope,
			linkedin_job_posting_enabled: !!linkedin_job_posting_settings?.enabled,
			linkedin_job_posting_company_id: linkedin.company_id,
			linkedin_job_posting_url: linkedin.url,
			groq_api_link: groq.api_link,
			groq_api_key: groq.api_key,
			switch_exchange_currency_to_automatic_mode: !!switch_exchange_currency_to_automatic_mode,
			currency_exchange_url,
			currency_exchange_key
		};

		return formData as IIntegrationSettingsFormValues;
	};

	const methods = useZodForm<IIntegrationSettingsFormValues>({
		inputSchema: [
			...msTeamsSchema,
			...powerBiSchema,
			...zoomSchema,
			...googleMeetSchema,
			...microsoftSchema,
			...inviewsSchema,
			...shlSchema,
			...webexSchema,
			...linkedinSchema,
			...groqSchema,
			...currencyExchangeSchema
		],
		defaultValues: getDefaultValues(),
		validateDependencyFields: true
	});

	const msTeamsEnabled = methods.watch('msteams_enabled');
	const powerBiEnabled = methods.watch('power_bi_enabled');
	const zoomEnabled = methods.watch('zoom_enabled');
	const googleMeetEnabled = methods.watch('google_meet_enabled');
	const microsoftEnabled = methods.watch('microsoft_enabled');
	const inviewsEnabled = methods.watch('inviews_enabled');
	const shlEnabled = methods.watch('shl_enabled');
	const webexEnabled = methods.watch('webex_enabled');
	const linkedinEnabled = methods.watch('linkedin_job_posting_enabled');

	const msTeamsFieldSchemas = withDisabled({schemas: msTeamsSchema.slice(1), disabled: !msTeamsEnabled});
	const powerBiFieldSchemas = powerBiSchema.slice(1);
	const zoomFieldSchemas = withDisabled({schemas: zoomSchema.slice(1), disabled: !zoomEnabled});
	const googleMeetFieldSchemas = withDisabled({schemas: googleMeetSchema.slice(1), disabled: !googleMeetEnabled});
	const microsoftFieldSchemas = withDisabled({schemas: microsoftSchema.slice(1), disabled: !microsoftEnabled});
	const inviewsFieldSchemas = withDisabled({schemas: inviewsSchema.slice(1), disabled: !inviewsEnabled});
	const shlFieldSchemas = withDisabled({schemas: shlSchema.slice(1), disabled: !shlEnabled});
	const webexFieldSchemas = withDisabled({schemas: webexSchema.slice(1), disabled: !webexEnabled});
	const linkedinFieldSchemas = withDisabled({schemas: linkedinSchema.slice(1), disabled: !linkedinEnabled});
	const currencyExchangeFieldSchemas = currencyExchangeSchema.slice(1);

	const handleUpdateIntegrationSettings = async (values: IIntegrationSettingsFormValues): Promise<void> => {
		resetErrors();
		const data = {...values};
		removeEmptyFields({data, withEmptyStringRemoving: true});
		const {groq_api_link, groq_api_key, ...restValues} = data;

		const payload: IIntegrationSettingsUpdatePayload = {
			...restValues,
			groq_ai_cv_parser: {
				required_fields: {
					api_link: groq_api_link,
					api_key: groq_api_key
				}
			}
		};
		try {
			await kbFetch(WEBSITE_SETTINGS_APIS.UPDATE_INTEGRATION_SETTINGS, {
				method: 'PATCH',
				payload
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [SETTINGS_API_LINKS.SETTINGS]
			});
			showSuccessToast({
				message: t('integration_settings_updated_successfully')
			});
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	const regeneratePowerBiApiKey = async (): Promise<void> => {
		setIsRegeneratingPowerBiKey(true);
		resetErrors();
		try {
			const response = await kbFetch<{key: string}>(WEBSITE_SETTINGS_APIS.REGENERATE_POWER_BI_API_KEY, {
				method: 'POST',
				payload: {}
			});
			methods.setValue('power_bi_api_key', response.key);
			showSuccessToast({
				message: t('power_bi_api_key_successfully_generated')
			});
		} catch (error) {
			setErrors(error as Errors);
			throw error;
		} finally {
			setIsRegeneratingPowerBiKey(false);
		}
	};

	return {
		methods,
		loading: methods.formState.isSubmitting,
		error,
		handleUpdateIntegrationSettings,
		regeneratePowerBiApiKey,
		isRegeneratingPowerBiKey,
		powerBiEnabled: !!powerBiEnabled,
		msTeamsFieldSchemas,
		powerBiFieldSchemas,
		zoomFieldSchemas,
		googleMeetFieldSchemas,
		microsoftFieldSchemas,
		inviewsFieldSchemas,
		shlFieldSchemas,
		webexFieldSchemas,
		linkedinFieldSchemas,
		currencyExchangeFieldSchemas
	};
};

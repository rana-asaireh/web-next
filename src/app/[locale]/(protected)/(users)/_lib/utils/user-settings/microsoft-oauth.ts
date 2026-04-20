import {MICROSOFT_OAUTH_V2_AUTHORIZE_URL} from '@users/_lib/constants/constants';
import {IMicrosoftWebsiteSettingsForOAuth} from '@users/_lib/models/user-settings.interface';

export function getMicrosoftOAuthAuthorizeUrl(
	websiteSettings: IMicrosoftWebsiteSettingsForOAuth | undefined,
	redirectUrl: string
): string | null {
	const requiredFields = websiteSettings?.microsoft_settings?.required_fields;
	const clientId = requiredFields?.client_id;
	const scope = requiredFields?.scope;
	if (!clientId || !scope) return null;

	return `${MICROSOFT_OAUTH_V2_AUTHORIZE_URL}?${new URLSearchParams({
		client_id: clientId,
		scope,
		redirect_url: redirectUrl,
		response_type: 'code',
		response_mode: 'query'
	}).toString()}`;
}

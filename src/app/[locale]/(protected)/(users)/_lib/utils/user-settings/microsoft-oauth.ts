import {MICROSOFT_OAUTH_V2_AUTHORIZE_URL} from '@users/_lib/constants/constants';
import {IMicrosoftWebsiteSettingsForOAuth} from '@users/_lib/models/user-settings.interface';

export function getMicrosoftOAuthAuthorizeUrl(
	websiteSettings: IMicrosoftWebsiteSettingsForOAuth | undefined,
	redirectUri: string
): string | null {
	const requiredFields = websiteSettings?.microsoft_settings?.required_fields;
	const clientId = requiredFields?.client_id;
	const scope = requiredFields?.scope;
	if (!clientId || !scope) return null;

	return `${MICROSOFT_OAUTH_V2_AUTHORIZE_URL}?client_id=${clientId}&scope=${scope}&redirect_uri=${redirectUri}&client-request-id=36d95f04-0dd6-4971-b331-55f9c69a6ccf&response_mode=query&response_type=code&x-client-SKU=msal.js.browser&x-client-VER=2.16.1&x-client-OS=&x-client-CPU=&client_info=1&code_challenge=TMl5OOHRzL0cqLwoIO1LPHf_ke5ISqtFMhpdhLJ8Kpw&code_challenge_method=S256&nonce=4380f20e-44ce-47ec-850d-41f8059b332b&state=eyJpZCI6IjJhNWY0MTYyLTQ1NTctNDVmMC05NjVlLWExMmU4NmY0ZDM1OCIsIm1ldGEiOnsiaW50ZXJhY3Rpb25UeXBlIjoicmVkaXJlY3QifX0%3D`;
}

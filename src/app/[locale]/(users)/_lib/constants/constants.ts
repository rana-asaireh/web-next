export const LOGIN_COOKIE_EXPIRATION_PERIOD = 60 * 60 * 24 * 30;

export const ACCOUNT_ADMIN = 'account-admin';

export const MICROSOFT_API_KEY = ({
	clientId,
	scope,
	redirectUri
}: {
	clientId: string;
	scope: string;
	redirectUri: string;
}): string =>
	`https://login.microsoftonline.com/common/oauth2/v2.0/authorize?${new URLSearchParams({
		client_id: clientId,
		scope,
		redirect_uri: redirectUri,
		response_type: 'code',
		response_mode: 'query'
	}).toString()}`;

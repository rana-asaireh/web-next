export const INTEGRATION_URLS = {
	MICROSOFT: ({clientId, scope, redirectUri}: {clientId: string; scope: string; redirectUri: string}): string =>
		`https://login.microsoftonline.com/common/oauth2/v2.0/authorize?${new URLSearchParams({
			client_id: clientId,
			scope,
			redirect_uri: redirectUri,
			response_type: 'code',
			response_mode: 'query'
		}).toString()}`
};

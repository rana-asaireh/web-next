export const API_LINKS = {
	LOGIN: '/auth/login',
	PUBLIC_KEY: '/auth/public-key',
	REFRESH_TOKEN: '/auth/refresh-token',
	FORGET_PASSWORD: '/users/forget-password',
	VERIFY_MFA: '/auth/mfa',
	RESET_PASSWORD: ({id, token, withLogout}: {id: string; token: string; withLogout?: boolean}): string =>
		`/users/${id}/reset-password?token=${token}${withLogout ? '&with_logout=true' : ''}`,
	RESET_MFA: ({id, token}: {id: string; token: string}): string =>
		`/users/${id}/reset-multi-factor-authentication?token=${token}`
};

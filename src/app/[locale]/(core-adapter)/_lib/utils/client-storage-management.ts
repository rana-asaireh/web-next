/**
 * Returns if the user is authenticated based on the cookie value.
 *
 * @param cookieValue - The value of the cookie to check for expiration.
 * @returns boolean indicating if the user is authenticated.
 */
export const isAuthenticatedUser = async (
	cookieValue: string
): Promise<boolean> => {
	try {
		return !(await isCookieExpired({cookieValue}));
	} catch {
		// Handle error
		return false;
	}
};

/**
 * Determines if a cookie is expired based on its expiration timestamp.
 * @param cookieValue - The value of the cookie, which includes the expiration timestamp.
 * @returns True if the cookie is expired, false otherwise.
 */
export const isCookieExpired = async ({
	cookieValue
}: {
	cookieValue: string;
}): Promise<boolean> => {
	const [, , expires = '0'] = cookieValue.split(':');
	const expirationTime = Number(expires);

	return Date.now() > expirationTime;
};

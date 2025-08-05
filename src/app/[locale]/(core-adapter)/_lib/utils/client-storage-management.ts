import {isClient} from './general';

/**
 * Stores a value in the browser's localStorage under the specified key.
 *
 * @param name - The key under which the value will be stored.
 * @param value - The value to store. It will be serialized to a JSON string.
 *
 * Does nothing if not running in a client environment.
 */
export const setLocalStorage = ({
	name,
	value
}: {
	name: string;
	value: unknown;
}): void => {
	if (!isClient) return;
	localStorage.setItem(name, JSON.stringify(value));
};

/**
 * Retrieves and parses a value from localStorage by its key name.
 *
 * @param name - The key name of the item to retrieve from localStorage.
 * @returns The parsed value from localStorage if it exists, otherwise null.
 */
export const getLocalStorage = ({name}: {name: string}): object | null => {
	if (!isClient) return null;
	const item = localStorage.getItem(name);

	return item ? JSON.parse(item) : null;
};

/**
 * Removes an item from the browser's localStorage by its key name.
 * Does nothing if executed in a non-client environment.
 *
 * @param name - The key name of the item to remove from localStorage.
 */
export const removeLocalStorage = ({name}: {name: string}): void => {
	if (!isClient) return;
	localStorage.removeItem(name);
};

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

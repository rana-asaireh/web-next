'use server';

import {cookies} from 'next/headers';
import {CookieSameSite} from '../model/http.type';

/**
 * Sets a cookie with given name and value.
 *
 * @param name - The name of the cookie.
 * @param value - The value to be set in the cookie.
 * @param options - Optional parameters for the cookie.
 */
export async function setCookie({
	name,
	value,
	options = {}
}: {
	name: string;
	value: string;
	options?: {
		path?: string;
		maxAge?: number;
		httpOnly?: boolean;
		secure?: boolean;
		sameSite?: CookieSameSite;
	};
}): Promise<void> {
	const {
		path,
		maxAge,
		httpOnly = true,
		secure = true,
		sameSite = true
	} = options;

	(await cookies()).set(name, value, {
		path,
		maxAge,
		httpOnly,
		secure,
		sameSite
	});
}

/**
 * Gets the value of a cookie by name.
 *
 * @param name - The name of the cookie.
 * @returns The value of the cookie.
 */
export async function getCookie({
	name
}: {
	name: string;
}): Promise<string | undefined> {
	return (await cookies()).get(name)?.value;
}

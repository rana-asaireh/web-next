import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {kbFetch} from '@bloovo/web-core/utils';
import * as crypto from 'crypto';
import {CipherKey} from 'crypto';
import {USER_TYPE} from '@users/_lib/models/user.enum';

const userEncryptionKey = process.env.NEXT_PUBLIC_USER_ENCRYPTION_KEY || ('' as string);
const userEncryptionAlgorithm = 'aes-256-ctr';

/**
 * Fetches the public key used for encrypting data (e.g., passwords) from the server.
 *
 * @returns A Promise resolving to the public key string.
 */
export const getPublicKey = async (): Promise<string> => {
	const {public_key} = await kbFetch<{public_key: string; algorithm: string}>(API_LINKS.PUBLIC_KEY);

	return public_key;
};

/**
 * Encrypts a password using the server-provided public key and RSA encryption.
 *
 * @param password - The plain text password to encrypt.
 * @returns A Promise resolving to the base64-encoded encrypted password.
 */
export const encryptPassword = async ({password}: {password: string}): Promise<string> => {
	const publicKey = await getPublicKey();
	const encryptedBuffer = crypto.publicEncrypt(
		{
			key: Buffer.from(publicKey).toString()
		},
		new Uint8Array(Buffer.from(password, 'utf-8'))
	);

	return encryptedBuffer.toString('base64');
};

/**
 * Decrypts encrypted user data using AES-256-CTR and a secret key from env variables.
 *
 * @param user - The encrypted user string in the format "iv:encryptedData".
 * @returns The decrypted user object.
 */
export const decryptUserData = ({user}: {user: string}): IUserFullData => {
	const encryptionKey = Buffer.from(userEncryptionKey, 'base64');
	const [ivHex, encryptedHex] = user.split(':');
	const iv = Buffer.from(ivHex, 'hex');
	const encryptedUser = Buffer.from(encryptedHex, 'hex');

	const decipher = crypto.createDecipheriv(
		userEncryptionAlgorithm,
		encryptionKey as CipherKey,
		iv as Uint8Array<ArrayBufferLike>
	);
	let decrypted = decipher.update(Uint8Array.from(encryptedUser));
	decrypted = Buffer.concat([
		decrypted as Uint8Array<ArrayBufferLike>,
		decipher.final() as Uint8Array<ArrayBufferLike>
	]);
	const decryptedUserData = JSON.parse(decrypted.toString());

	return {
		...decryptedUserData,
		type: decryptedUserData.type === 'Client' ? USER_TYPE.COMPANY : decryptedUserData.type
	};
};

import {API_LINKS} from '@auth/_lib/constants/apis';
import {kbFetch} from '@bloovo/web-core/utils';
import * as crypto from 'crypto';

export const getPublicKey = async (): Promise<string> => {
	const {public_key} = await kbFetch<{public_key: string; algorithm: string}>(
		API_LINKS.PUBLIC_KEY
	);

	return public_key;
};

export const encryptPassword = async ({
	password
}: {
	password: string;
}): Promise<string> => {
	const publicKey = await getPublicKey();
	const encryptedBuffer = crypto.publicEncrypt(
		{
			key: Buffer.from(publicKey).toString()
		},
		new Uint8Array(Buffer.from(password, 'utf-8'))
	);

	return encryptedBuffer.toString('base64');
};

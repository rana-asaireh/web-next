'use client';

import {io, Socket} from 'socket.io-client';

const SOCKET_URL = process.env.NEXT_PUBLIC_INTERNAL_API_SERVER?.replace(
	/\/api$/,
	''
) as string;

export const socket: Socket = io(SOCKET_URL, {
	autoConnect: false,
	transports: ['websocket'],
	withCredentials: true,
	reconnection: true,
	reconnectionAttempts: 10,
	reconnectionDelay: 1000
});

export const connectSocket = async ({
	accessToken
}: {
	accessToken: string;
}): Promise<void> => {
	if (socket.connected) {
		return;
	}

	socket.auth = {
		token: `Bearer ${accessToken}`
	};

	socket.connect();
};

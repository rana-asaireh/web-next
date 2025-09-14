'use client';

import {io, Socket} from 'socket.io-client';
import {getCurrentUser} from '@users/_lib/utils/users-management';

const SOCKET_URL = process.env.NEXT_PUBLIC_API_SERVER?.replace(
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

export const connectSocket = async (): Promise<void> => {
	const currentUser = await getCurrentUser();
	const accessToken = currentUser?.accessToken;

	if (socket.connected) {
		return;
	}

	socket.auth = {
		token: `Bearer ${accessToken}`
	};

	socket.connect();
};

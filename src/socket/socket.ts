'use client';

import {io, Socket} from 'socket.io-client';

const SOCKET_URL = process.env.NEXT_PUBLIC_API_SERVER as string;

export const socket: Socket = io(`${SOCKET_URL}/notifications`, {
	transports: ['websocket'],
	withCredentials: true,
	reconnection: true,
	reconnectionAttempts: 10,
	reconnectionDelay: 1000
});

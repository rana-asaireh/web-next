import {Socket} from 'socket.io-client';

export interface ISocketContext {
	socket?: Socket;
	isConnected: boolean;
	initializeSocket: (params: {accessToken: string}) => void;
	disconnectSocket: () => void;
}

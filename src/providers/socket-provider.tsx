'use client';

import React, {
	createContext,
	useContext,
	useEffect,
	useState,
	ReactNode,
	useCallback
} from 'react';
import {socket, connectSocket} from '@/socket/socket';
import {Socket} from 'socket.io-client';
import {useCurrentUserContext} from '@providers/current-user-provider';

interface SocketContextType {
	socket?: Socket;
	isConnected: boolean;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const SocketProvider = ({
	children
}: {
	children: ReactNode;
}): React.ReactNode => {
	const [isConnected, setIsConnected] = useState(false);
	const {userLightData} = useCurrentUserContext();

	const onConnect = () => setIsConnected(true);
	const onDisconnect = () => setIsConnected(false);

	const bindSocketEvents = useCallback(() => {
		connectSocket({accessToken: userLightData?.accessToken as string});
		socket?.on('connect', onConnect);
		socket?.on('disconnect', onDisconnect);
		socket?.on('connect_error', async () => {
			socket?.connect();
		});
	}, [userLightData?.accessToken]);
	const cleanupSocketEvents = useCallback(() => {
		socket?.off('connect', onConnect);
		socket?.off('disconnect', onDisconnect);
		socket?.disconnect();
	}, []);
	useEffect(() => {
		bindSocketEvents();

		return () => {
			cleanupSocketEvents();
		};
	}, [bindSocketEvents, cleanupSocketEvents, userLightData?.accessToken]);

	return (
		<SocketContext.Provider value={{socket, isConnected}}>
			{children}
		</SocketContext.Provider>
	);
};

export const useSocket: () => SocketContextType = () => {
	const context = useContext(SocketContext);
	if (!context) {
		throw new Error(
			'useSocket must be used within a SocketProvider and with socket initialized'
		);
	}

	return context;
};

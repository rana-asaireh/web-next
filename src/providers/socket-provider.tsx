'use client';

import React, {createContext, useContext, useEffect, useState, ReactNode, useCallback, useMemo} from 'react';
import {socket, connectSocket} from '@/socket/socket';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {SOCKET_CHANNELS} from '@/socket/socket-channels';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {NOTIFICATIONS_APIS} from '@notifications/_lib/constants/apis';
import {ISocketContext} from '@core-adapter/_lib/model/socket.interface';

const SocketContext = createContext<ISocketContext | undefined>(undefined);

/**
 * Socket Provider Component
 * Manages socket lifecycle, event listeners, and connection state
 */
export const SocketProvider = ({children}: {children: ReactNode}): React.ReactNode => {
	const [isConnected, setIsConnected] = useState(false); // Global connection status
	const {userLightData} = useCurrentUserContext();
	const accessToken = userLightData?.accessToken as string;

	// Connection event handlers
	const onConnect = useCallback(() => setIsConnected(true), []);
	const onDisconnect = useCallback(() => setIsConnected(false), []);

	/**
	 * Notification Listener
	 * Memoized to ensure stable function reference for socket.off()
	 * Triggers SWR revalidation for real-time data updates
	 */
	const onNotification = useCallback(() => {
		revalidateByBaseApiKeys({
			keysToRevalidate: [NOTIFICATIONS_APIS.UNREAD_NOTIFICATIONS, NOTIFICATIONS_APIS.USER_NOTIFICATIONS],
			revalidate: true
		});
	}, []);

	/**
	 * Removes listeners to prevent memory leaks and duplicate events
	 */
	const cleanupSocketEvents = useCallback(() => {
		socket.off('connect', onConnect);
		socket.off('disconnect', onDisconnect);
		socket.off(SOCKET_CHANNELS.NOTIFICATION, onNotification);
	}, [onConnect, onDisconnect, onNotification]);

	/**
	 * Binds necessary listeners to the socket instance
	 */
	const bindSocketEvents = useCallback(() => {
		cleanupSocketEvents(); // Ensure no duplicates
		socket.on('connect', onConnect);
		socket.on('disconnect', onDisconnect);
		socket.on(SOCKET_CHANNELS.NOTIFICATION, onNotification);
	}, [cleanupSocketEvents, onConnect, onDisconnect, onNotification]);

	/**
	 * Establishes socket connection with the provided token
	 * Includes a guard to prevent redundant reconnections
	 */
	const initializeSocket = useCallback(
		({accessToken}: {accessToken: string}) => {
			const token = accessToken;
			if (!token) return;

			if (socket.connected && (socket.auth as {token?: string})?.token === `Bearer ${token}`) {
				return;
			}

			connectSocket({accessToken: token});
			bindSocketEvents();
		},
		[bindSocketEvents]
	);

	/**
	 * Manual disconnect utility including listener cleanup
	 */
	const disconnectSocket = useCallback(() => {
		cleanupSocketEvents();
		socket.disconnect();
		setIsConnected(false);
	}, [cleanupSocketEvents]);

	/**
	 * Auto-init when token is available in context
	 */
	useEffect(() => {
		if (accessToken) {
			initializeSocket({accessToken});
		}

		return () => {
			disconnectSocket();
		};
	}, [accessToken, initializeSocket, disconnectSocket]);

	const contextValue = useMemo(
		() => ({
			socket,
			isConnected,
			initializeSocket,
			disconnectSocket
		}),
		[isConnected, initializeSocket, disconnectSocket]
	);

	return <SocketContext.Provider value={contextValue}>{children}</SocketContext.Provider>;
};

/**
 * Custom hook for consuming socket context
 */
export const useSocket: () => ISocketContext = () => {
	const context = useContext(SocketContext);
	if (!context) {
		throw new Error('useSocket must be used within a SocketProvider and with socket initialized');
	}

	return context;
};

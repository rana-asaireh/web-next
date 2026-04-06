'use client';

import React, {createContext, useContext, useEffect, useState, ReactNode, useCallback} from 'react';
import {socket, connectSocket} from '@/socket/socket';
import {Socket} from 'socket.io-client';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {SOCKET_CHANNELS} from '@/socket/socket-channels';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {NOTIFICATIONS_APIS} from '@notifications/_lib/constants/apis';
import {IMaintenanceDetailsMessage} from '@settings/_lib/models/website-settings.interface';

/**
 * Socket Context Definition
 */
interface SocketContextType {
	socket?: Socket;
	isConnected: boolean;
	maintenanceDetails: IMaintenanceDetailsMessage | null;
	initializeSocket: (accessToken?: string) => void;
	disconnectSocket: () => void;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

/**
 * Socket Provider Component
 * Manages socket lifecycle, event listeners, and connection state
 */
export const SocketProvider = ({children}: {children: ReactNode}): React.ReactNode => {
	const [isConnected, setIsConnected] = useState(false); // Global connection status
	const [maintenanceDetails] = useState<IMaintenanceDetailsMessage | null>(null); // Website maintenance status
	const {userLightData} = useCurrentUserContext(); // Access user session data
	const accessTokenInContext = userLightData?.accessToken as string;

	// Connection event handlers
	const onConnect = () => setIsConnected(true);
	const onDisconnect = () => setIsConnected(false);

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
	const removeListeners = () => {
		socket.off('connect', onConnect);
		socket.off('disconnect', onDisconnect);
		socket.off(SOCKET_CHANNELS.NOTIFICATION, onNotification);
	};

	/**
	 * Binds necessary listeners to the socket instance
	 */
	const bindListeners = () => {
		removeListeners(); // Ensure no duplicates
		socket.on('connect', onConnect);
		socket.on('disconnect', onDisconnect);
		socket.on(SOCKET_CHANNELS.NOTIFICATION, onNotification);
	};

	/**
	 * Establishes socket connection with the provided token
	 * Includes a guard to prevent redundant reconnections
	 */
	const initializeSocket = (accessToken?: string) => {
		const token = accessToken || accessTokenInContext;
		if (!token) return;

		if (socket.connected && (socket.auth as {token?: string})?.token === `Bearer ${token}`) {
			return;
		}

		connectSocket({accessToken: token});
		bindListeners();
	};

	/**
	 * Manual disconnect utility including listener cleanup
	 */
	const disconnectSocket = () => {
		removeListeners();
		socket.disconnect();
		setIsConnected(false);
	};

	/**
	 * Auto-init when token is available in context
	 */
	useEffect(() => {
		if (accessTokenInContext) {
			initializeSocket(accessTokenInContext);
		}
	}, [accessTokenInContext]);

	return (
		<SocketContext.Provider value={{socket, isConnected, maintenanceDetails, initializeSocket, disconnectSocket}}>
			{children}
		</SocketContext.Provider>
	);
};

/**
 * Custom hook for consuming socket context
 */
export const useSocket: () => SocketContextType = () => {
	const context = useContext(SocketContext);
	if (!context) {
		throw new Error('useSocket must be used within a SocketProvider and with socket initialized');
	}

	return context;
};

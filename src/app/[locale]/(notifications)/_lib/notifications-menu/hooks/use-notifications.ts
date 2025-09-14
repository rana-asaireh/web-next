import {useSocket} from '@providers/socket-provider';
import {useEffect, useState, useCallback} from 'react';

import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {NOTIFICATIONS_APIS} from '@notifications/_lib/constants/apis';
import {useCurrentUserContext} from '@providers/current-user-provider';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

const useNotifications = (): {
	isReceivingNotification: boolean;
	notificationCounter: number;
	revalidateUnseenCounter: () => void;
} => {
	const {socket} = useSocket();
	const {userLightData} = useCurrentUserContext();
	const [notificationCounter, setNotificationCounter] = useState<number>(0);
	const [isReceivingNotification, setReceivingNotification] =
		useState<boolean>(false);

	const {data} = useKbFetch<{unseen_count: number}>({
		url: NOTIFICATIONS_APIS.UNREAD_NOTIFICATIONS
	});

	const revalidateUnseenCounter = useCallback(() => {
		revalidateByBaseApiKeys({
			keysToRevalidate: [NOTIFICATIONS_APIS.UNREAD_NOTIFICATIONS],
			revalidate: true
		});
	}, []);

	useEffect(() => {
		const streamCounterNotification = () => {
			setNotificationCounter((prev: number) => +prev + 1);
			processingReceiveNotification();
		};

		const userId = userLightData?._id;
		if (!socket || !userId) return;
		socket?.on(userId, streamCounterNotification);

		return () => {
			socket?.off(userId, streamCounterNotification);
		};
	}, [socket, userLightData?._id]);

	useEffect(() => {
		if (data) {
			setNotificationCounter(data?.unseen_count);
			processingReceiveNotification();
		}
	}, [data]);

	// This adds a blurring animation when a new notification is received
	const processingReceiveNotification = () => {
		setReceivingNotification(true);
		setTimeout(() => {
			setReceivingNotification(false);
		}, 2000);
	};

	return {
		notificationCounter,
		isReceivingNotification,
		revalidateUnseenCounter
	};
};

export default useNotifications;

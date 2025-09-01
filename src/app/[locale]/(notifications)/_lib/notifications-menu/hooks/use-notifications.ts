import {useSocket} from '@providers/socket-provider';
import {useEffect, useState} from 'react';
import {NOTIFICATIONS_APIS} from '@notifications/_lib/constants/apis';
import {useCurrentUser} from '@providers/current-user-provider';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

const useNotifications = (): {
	isReceivingNotification: boolean;
	notificationCounter: number;
} => {
	const {socket} = useSocket();
	const {user} = useCurrentUser();
	const [notificationCounter, setNotificationCounter] = useState<number>(0);
	const [isReceivingNotification, setReceivingNotification] =
		useState<boolean>(false);
	const {data: unseenDataResponse} = useKbFetch<{unseen_count: number}>({
		url: NOTIFICATIONS_APIS.UNREAD_NOTIFICATIONS
	});
	const streamCounterNotification = () => {
		setNotificationCounter((prev: number) => +prev + 1);
		processingReceiveNotification();
	};

	useEffect(() => {
		const userId = user?._id;
		if (!socket || !userId) return;
		socket?.on(userId, streamCounterNotification);

		return () => {
			socket?.off(userId, streamCounterNotification);
		};
	}, [socket]);

	useEffect(() => {
		if (unseenDataResponse) {
			setNotificationCounter(unseenDataResponse?.unseen_count);
			processingReceiveNotification();
		}
	}, [unseenDataResponse]);

	// This adds a blurring animation when a new notification is received
	const processingReceiveNotification = () => {
		setReceivingNotification(true);
		setTimeout(() => {
			setReceivingNotification(false);
		}, 2000);
	};

	return {
		notificationCounter,
		isReceivingNotification
	};
};

export default useNotifications;

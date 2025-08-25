import {useSocket} from '@providers/socket-provider';
import {useEffect, useState} from 'react';
import {useCurrentUser} from '@providers/current-user-provider';
import useNotificationsList from './use-notifications-list';

const useNotifications = (): {
	isReceivingNotification: boolean;
	notificationCounter: number;
} => {
	const {notificationsDocs} = useNotificationsList();
	const initialNotificationCounter =
		notificationsDocs[0]?.unseen_notifications || 0;
	const {socket} = useSocket();
	const {user} = useCurrentUser();
	const [notificationCounter, setNotificationCounter] = useState<number>(
		initialNotificationCounter
	);
	const [isReceivingNotification, setReceivingNotification] =
		useState<boolean>(false);

	useEffect(() => {
		if (notificationsDocs) {
			setNotificationCounter(
				notificationsDocs[0]?.unseen_notifications || 0
			);
		}
	}, [notificationsDocs]);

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

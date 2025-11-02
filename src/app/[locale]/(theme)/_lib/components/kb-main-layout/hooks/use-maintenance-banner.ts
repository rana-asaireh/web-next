'use client';

import {useState, useEffect} from 'react';
import {useSocket} from '@providers/socket-provider';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useLocale} from 'next-intl';
import {getLocalStorage, setLocalStorage} from '@bloovo/web-core/utils';
import {IMaintenanceDetailsMessage} from '@settings/_lib/models/website-settings.interface';
import {SOCKET_CHANNELS} from '@/socket/socket-channels';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

const MAINTENANCE_BANNER_STORAGE_KEY = 'isBannerMessageClosed';

export const useMaintenanceBanner = (): {
	maintenanceMessage: string;
	isVisible: boolean;
	closeBanner: () => void;
} => {
	const [maintenanceMessage, setMaintenanceMessage] = useState<string>('');
	const {settings} = useWebsiteSettings();
	const {socket} = useSocket();
	const {userLightData} = useCurrentUserContext();
	const locale = useLocale();
	const currentLanguage =
		locale.toUpperCase() as keyof IMaintenanceDetailsMessage;

	const closeBanner = () => {
		setMaintenanceMessage('');
		setLocalStorage({
			name: MAINTENANCE_BANNER_STORAGE_KEY,
			value: true
		});
	};

	const getTranslatedMessage = ({
		message
	}: {
		message?: IMaintenanceDetailsMessage;
	}): string => {
		if (!message) return '';

		return message[currentLanguage] || message['EN'] || '';
	};

	useEffect(() => {
		const maintenanceDetails = settings?.maintenance_details?.message;
		if (!maintenanceDetails) return;
		const maintenanceDetailsMessage = getTranslatedMessage({
			message: maintenanceDetails
		});
		setMaintenanceMessage(maintenanceDetailsMessage);
	}, [settings?.maintenance_details]);

	// Socket listener for maintenance messages
	useEffect(() => {
		if (!socket || !userLightData?._id) return;

		const handleMaintenanceMessage = ({
			message_content
		}: {
			message_content?: {message?: IMaintenanceDetailsMessage};
		}) => {
			setMaintenanceMessage(
				getTranslatedMessage({
					message: message_content?.message
				})
			);
		};

		socket.on(SOCKET_CHANNELS.MAINTENANCE, handleMaintenanceMessage);

		return () => {
			socket.off(SOCKET_CHANNELS.MAINTENANCE, handleMaintenanceMessage);
		};
	}, [socket, userLightData?._id]);

	return {
		maintenanceMessage,
		isVisible:
			!!maintenanceMessage &&
			!getLocalStorage({name: MAINTENANCE_BANNER_STORAGE_KEY}),
		closeBanner
	};
};

export const NOTIFICATION_BASE_API = ' ';
export const NOTIFICATIONS_APIS = {
	USER_NOTIFICATIONS: '',
	UNREAD_NOTIFICATIONS: '',
	READ_ALL_NOTIFICATIONS: '',
	READ_NOTIFICATIONS: (notificationId: string): string => `${notificationId}`
};

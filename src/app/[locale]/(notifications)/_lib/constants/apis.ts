const NOTIFICATION_BASE_API = '/notifications/v2/user';
export const NOTIFICATIONS_APIS = {
	USER_NOTIFICATIONS: `${NOTIFICATION_BASE_API}`,
	UNREAD_NOTIFICATIONS: `${NOTIFICATION_BASE_API}/unread-count`,
	READ_ALL_NOTIFICATIONS: `${NOTIFICATION_BASE_API}/mark-all-read`,
	READ_NOTIFICATIONS: (notificationId: string): string =>
		`${NOTIFICATION_BASE_API}/read/${notificationId}`
};

import {NotificationData, notifications} from '@mantine/notifications';
import {
	LAYOUT_COLORS,
	NOTIFICATION_AUTO_CLOSE_TIME
} from '@core/ui/theme/constants';
import {INotificationFunctionParams} from '@core/models/notification.interface';
import {ToastType} from '@core/ui/components/models/toast.type';

const createToast =
	(type: ToastType) =>
		({title, message, t}: INotificationFunctionParams): void => {
			notifications.show(NOTIFICATION[type]({message, t, title}));
		};

export const showSuccessToast = createToast('SUCCESS');
export const showWarningToast = createToast('WARNING');
export const showDangerToast = createToast('DANGER');
export const showDefaultToast = createToast('DEFAULT');

export const NOTIFICATION = {
	SUCCESS: ({
		message,
		t,
		title
	}: INotificationFunctionParams): NotificationData => ({
		color: 'var(--mantine-color-white)',
		bg: LAYOUT_COLORS.SUCCESS_COLOR,
		loading: false,
		title: title || (t ? t('successfully_updated') : ''),
		message,
		autoClose: NOTIFICATION_AUTO_CLOSE_TIME
	}),
	WARNING: ({
		message,
		title
	}: INotificationFunctionParams): NotificationData => ({
		color: 'var(--mantine-color-white)',
		bg: LAYOUT_COLORS.YELLOW_COLOR,
		loading: false,
		title,
		message,
		autoClose: NOTIFICATION_AUTO_CLOSE_TIME
	}),
	DANGER: ({
		message,
		title
	}: INotificationFunctionParams): NotificationData => ({
		color: 'var(--mantine-color-white)',
		bg: LAYOUT_COLORS.DANGER_COLOR,
		loading: false,
		title,
		message,
		autoClose: NOTIFICATION_AUTO_CLOSE_TIME
	}),
	DEFAULT: ({
		message,
		title
	}: INotificationFunctionParams): NotificationData => ({
		color: 'var(--mantine-primary-color-filled)',
		bg: 'var(--mantine-color-white)',
		loading: false,
		title,
		message,
		variant: 'default',
		autoClose: NOTIFICATION_AUTO_CLOSE_TIME
	}),
	LOADING: ({
		message,
		t,
		title
	}: INotificationFunctionParams): NotificationData => ({
		loading: true,
		title: title || (t ? t('loading') : ''),
		message: message,
		autoClose: false
	})
};

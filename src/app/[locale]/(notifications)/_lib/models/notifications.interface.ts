import {IElasticResponse, IInfiniteDataResponse} from '@bloovo/web-core/ui';

export interface INotifications extends IElasticResponse {
	docs: INotification[];
}

interface IOnBehalf {
	first_name?: string;
	last_name?: string;
	type?: string;
	_id?: string;
	full_name?: string;
}
export interface INotification {
	_id: string;
	userId: string;
	link?: string;
	senderName: string;
	image?: string;
	created_at: string;
	notification_title: string;
	notification_content: string;
	seen: boolean;
	on_behalf?: IOnBehalf;
}

export interface IUseNotificationsItemResponse {
	isNotificationModalContentOpened: boolean;
	notification_content?: string;
	notification_title: string;
	openNotificationItem: ({
		itemIndex,
		parentIndex
	}: {
		itemIndex: number;
		parentIndex: number;
	}) => Promise<void>;
	closeNotificationModalContent: () => void;
	seen: boolean;
	created_at: string;
}
export interface IUseNotificationsListResponse {
	notificationsDocs?: IInfiniteDataResponse<INotification>[];
	isLoadingNotification: boolean;
	isLoadingPaginatedData: boolean;
	readNotification: ({
		notificationId,
		itemIndex,
		parentIndex
	}: {
		notificationId: string;
		itemIndex: number;
		parentIndex: number;
	}) => Promise<void>;
	markAllNotificationsAsRead: () => Promise<void>;
	loadMoreData: () => void;
	hasNotifications: boolean;
}

import {
	INotification,
	IUseNotificationsItemResponse
} from '@notifications/_lib/models/notifications.interface';
import {useDisclosure} from '@mantine/hooks';
import {useRouter} from 'next/navigation';
import useNotificationsList from '@notifications/_lib/notifications-menu/hooks/use-notifications-list';

const useNotificationsItem = ({
	notification
	// setNotificationModalContentOpened
}: {
	notification: INotification;
	// setNotificationModalContentOpened: (opened: boolean) => void;
}): IUseNotificationsItemResponse => {
	const router = useRouter();

	const [
		isNotificationModalContentOpened,
		{
			open: openNotificationModalContent,
			close: closeNotificationModalContent
		}
	] = useDisclosure(false);

	const {
		seen: isRead,
		_id,
		link,
		notification_content: content,
		notification_title: subject,
		created_at: createdAt
	} = notification || {};

	const {readNotification} = useNotificationsList();

	const openNotificationItem = async ({
		itemIndex,
		parentIndex
	}: {
		itemIndex: number;
		parentIndex: number;
	}) => {
		if (content) {
			// setNotificationModalContentOpened(true);
			openNotificationModalContent();
			if (!isRead)
				await readNotification({
					notificationId: _id,
					parentIndex,
					itemIndex
				});
		} else if (link) {
			router?.push(link);
		}
	};

	return {
		isNotificationModalContentOpened,
		content,
		subject,
		openNotificationItem,
		closeNotificationModalContent,
		isRead,
		createdAt
	};
};

export default useNotificationsItem;

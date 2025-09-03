import {
	INotification,
	IUseNotificationsItemResponse
} from '@notifications/_lib/models/notifications.interface';
import {useDisclosure} from '@mantine/hooks';
import {useRouter} from 'next/navigation';
import useNotificationsList from '@notifications/_lib/notifications-menu/hooks/use-notifications-list';

const useNotificationsItem = ({
	notification
}: {
	notification: INotification;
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
		seen,
		_id,
		link,
		notification_content,
		notification_title,
		created_at
	} = notification || {};

	const {readNotification} = useNotificationsList();

	const openNotificationItem = async ({
		itemIndex,
		parentIndex
	}: {
		itemIndex: number;
		parentIndex: number;
	}) => {
		if (notification_content) {
			openNotificationModalContent();
			if (!seen)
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
		notification_content,
		notification_title,
		openNotificationItem,
		closeNotificationModalContent,
		seen,
		created_at
	};
};

export default useNotificationsItem;

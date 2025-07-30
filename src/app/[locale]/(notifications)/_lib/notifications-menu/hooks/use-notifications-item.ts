import {
	INotification,
	IUseNotificationsItemResponse
} from '@notifications/_lib/models/notifications.interface';
import {useDisclosure} from '@mantine/hooks';
import {useRouter} from 'next/navigation';
import useNotificationsList from '@notifications/_lib/notifications-menu/hooks/use-notifications-list';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';

const useNotificationsItem = ({
	notification,
	locale,
	setNotificationModalContentOpened
}: {
	notification: INotification;
	locale: LanguagesAbbreviations;
	setNotificationModalContentOpened: (opened: boolean) => void;
}): IUseNotificationsItemResponse => {
	const router = useRouter();

	const [
		isNotificationModalContentOpened,
		{
			open: openNotificationModalContent,
			close: closeNotificationModalContent
		}
	] = useDisclosure(false);

	const {isRead, _id, link, template} = notification || {};
	const {subject, content} = template?.[locale] || {};
	const {readNotification} = useNotificationsList();

	const openNotificationItem = async ({
		itemIndex,
		parentIndex
	}: {
		itemIndex: number;
		parentIndex: number;
	}) => {
		if (content) {
			setNotificationModalContentOpened(true);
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
		closeNotificationModalContent
	};
};

export default useNotificationsItem;

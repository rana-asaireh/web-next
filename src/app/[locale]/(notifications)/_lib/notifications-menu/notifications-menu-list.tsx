import React, {ReactNode} from 'react';
import NotificationsMenuItem from './notifications-menu-item';
import {INotification} from '@notifications/_lib/models/notifications.interface';
import {Flex, Loader} from '@mantine/core';
import {IInfiniteDataResponse} from '@bloovo/web-core/ui';

const NotificationsMenuList = ({
	notificationsDocs,
	isLoadingPaginatedData
	// setNotificationModalContentOpened
}: {
	notificationsDocs: IInfiniteDataResponse<INotification>[];
	isLoadingPaginatedData: boolean;
	// setNotificationModalContentOpened: (opened: boolean) => void;
}): ReactNode => {
	return (
		<>
			{notificationsDocs?.map((page, parentIndex) =>
				page?.docs?.map((item, itemIndex) => (
					<NotificationsMenuItem
						key={`${item._id}-${parentIndex}-${itemIndex}`}
						parentIndex={parentIndex}
						itemIndex={itemIndex}
						notification={item}
						// setNotificationModalContentOpened={
						// 	setNotificationModalContentOpened
						// }
					/>
				))
			)}
			{isLoadingPaginatedData && (
				<Flex justify="center" py="sm">
					<Loader
						color="var(--mantine-primary-color-filled)"
						size="sm"
					/>
				</Flex>
			)}
		</>
	);
};

export default NotificationsMenuList;

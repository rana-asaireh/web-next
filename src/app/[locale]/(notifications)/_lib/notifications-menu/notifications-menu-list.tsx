import React, {ReactNode} from 'react';
import NotificationsMenuItem from './notifications-menu-item';
import {INotification} from '@notifications/_lib/models/notifications.interface';
import {Flex, Loader} from '@mantine/core';
import {IInfiniteDataResponse} from '@bloovo/web-core/ui';

const NotificationsMenuList = ({
	notificationsDocs,
	isLoadingPaginatedData,
	readNotification
}: {
	notificationsDocs: IInfiniteDataResponse<INotification>[];
	isLoadingPaginatedData: boolean;
	readNotification: ({
		notificationId,
		itemIndex,
		parentIndex
	}: {
		notificationId: string;
		itemIndex: number;
		parentIndex: number;
	}) => void;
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
						readNotification={readNotification}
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

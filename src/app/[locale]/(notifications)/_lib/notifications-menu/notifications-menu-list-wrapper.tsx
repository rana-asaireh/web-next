import React, {ReactNode, useRef} from 'react';
import {Flex, Divider, ScrollArea} from '@mantine/core';
import NotificationsMenuLoading from './notifications-menu-loading';
import useNotificationsList from '@notifications/_lib/notifications-menu/hooks/use-notifications-list';
import NotificationsMenuListHeader from './notifications-menu-list-header';
import NotificationsMenuList from './notifications-menu-list';
import {useScroll} from '@bloovo/web-core/hooks';
import classes from './notifications.module.css';

const NotificationsMenuListWrapper = ({
	notificationCounter,
	revalidateUnseenCounter
}: {
	notificationCounter: number;
	revalidateUnseenCounter: () => void;
}): ReactNode => {
	const notificationScrollRef = useRef<HTMLDivElement>(null);
	const {
		notificationsDocs,
		isLoadingNotification,
		isLoadingPaginatedData,
		loadMoreData,
		readNotification,
		markAllNotificationsAsRead
	} = useNotificationsList({revalidateUnseenCounter});

	const {onBottomScroll} = useScroll({
		ref: notificationScrollRef,
		callback: loadMoreData,
		isLoading: isLoadingPaginatedData
	});

	const hasNotifications = (notificationsDocs?.[0]?.docs?.length ?? 0) > 0;

	return (
		<Flex h="100vh" direction="column">
			<NotificationsMenuListHeader
				notificationCounter={notificationCounter}
				isMarkAsReadShown={!!notificationsDocs?.length}
				markAllNotificationsAsRead={markAllNotificationsAsRead}
			/>
			<Divider color="misc.1" />
			<ScrollArea
				flex={1}
				type="auto"
				scrollbars="y"
				scrollbarSize={12}
				viewportRef={notificationScrollRef}
				onScrollPositionChange={onBottomScroll}
				classNames={{
					thumb: classes.scrollAreaThumb
				}}
			>
				{isLoadingNotification && <NotificationsMenuLoading />}
				{!isLoadingNotification && hasNotifications && (
					<NotificationsMenuList
						notificationsDocs={notificationsDocs ?? []}
						isLoadingPaginatedData={isLoadingPaginatedData}
						readNotification={readNotification}
					/>
				)}
			</ScrollArea>
		</Flex>
	);
};

export default NotificationsMenuListWrapper;

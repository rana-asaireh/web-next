import React, {ReactNode, useRef} from 'react';
import {Flex, Divider, ScrollArea} from '@mantine/core';
import NotificationsMenuLoading from './notifications-menu-loading';
import useNotificationsList from '@notifications/_lib/notifications-menu/hooks/use-notifications-list';
import NotificationsMenuListHeader from './notifications-menu-list-header';
import NotificationsMenuList from './notifications-menu-list';
import {useScroll} from '@bloovo/web-core/hooks';

const NotificationsMenuListWrapper = ({
	notificationCounter,
	revalidateUnseenCounter,
	onCloseDrawer
}: {
	notificationCounter: number;
	revalidateUnseenCounter: () => void;
	onCloseDrawer: () => void;
}): ReactNode => {
	const notificationScrollRef = useRef<HTMLDivElement>(null);
	const {
		notificationsDocs,
		isLoadingNotification,
		isLoadingPaginatedData,
		loadMoreData,
		readNotification,
		markAllNotificationsAsRead,
		hasNotifications
	} = useNotificationsList({revalidateUnseenCounter});

	const {onBottomScroll} = useScroll({
		ref: notificationScrollRef,
		callback: loadMoreData,
		isLoading: isLoadingPaginatedData
	});

	return (
		<Flex h="100vh" direction="column">
			<NotificationsMenuListHeader
				notificationCounter={notificationCounter}
				isMarkAsReadShown={!!notificationsDocs?.length}
				markAllNotificationsAsRead={markAllNotificationsAsRead}
				onCloseDrawer={onCloseDrawer}
			/>
			<Divider color="misc.1" />
			<ScrollArea
				flex={1}
				type="auto"
				scrollbars="y"
				scrollbarSize={12}
				viewportRef={notificationScrollRef}
				onScrollPositionChange={onBottomScroll}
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

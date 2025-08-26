import React, {ReactNode, useRef} from 'react';
import {Box, Divider, ScrollArea} from '@mantine/core';
import NotificationsMenuLoading from './notifications-menu-loading';
import useNotificationsList from '@notifications/_lib/notifications-menu/hooks/use-notifications-list';
import NotificationsMenuListHeader from './notifications-menu-list-header';
import NotificationsMenuList from './notifications-menu-list';
import {useTranslations} from 'next-intl';
import {useScroll} from '@bloovo/web-core/hooks';
import {KbNoResultWrapper} from '@bloovo/web-core/ui';

const NotificationsMenuListWrapper = ({
	notificationCounter
}: {
	notificationCounter: number;
}): ReactNode => {
	const t = useTranslations('notifications');

	const notificationScrollRef = useRef<HTMLDivElement>(null);
	const {
		notificationsDocs,
		isLoadingNotification,
		isLoadingPaginatedData,
		loadMoreData
	} = useNotificationsList();

	const {onBottomScroll} = useScroll({
		ref: notificationScrollRef,
		callback: loadMoreData,
		isLoading: isLoadingPaginatedData
	});

	const hasNotifications =
		notificationsDocs &&
		notificationsDocs[0] &&
		notificationsDocs[0].docs?.length > 0;
	const noNotificationsFound =
		notificationsDocs &&
		notificationsDocs[0] &&
		notificationsDocs[0].docs?.length === 0;

	return (
		<Box
			style={{
				height: '100vh',
				display: 'flex',
				flexDirection: 'column'
			}}
		>
			<NotificationsMenuListHeader
				notificationCounter={notificationCounter}
				isMarkAsReadShown={!!notificationsDocs?.length}
			/>
			<Divider color="misc.1" />
			<ScrollArea
				style={{flex: 1}}
				type="auto"
				scrollbars="y"
				scrollbarSize={12}
				viewportRef={notificationScrollRef}
				onScrollPositionChange={onBottomScroll}
				styles={{
					thumb: {
						backgroundColor: 'misc.2',
						'&:hover': {
							backgroundColor: 'misc.8'
						}
					}
				}}
			>
				{isLoadingNotification && <NotificationsMenuLoading />}
				{!isLoadingNotification && hasNotifications && (
					<NotificationsMenuList
						notificationsDocs={notificationsDocs}
						isLoadingPaginatedData={isLoadingPaginatedData}
					/>
				)}
				{!isLoadingNotification && noNotificationsFound && (
					<Box h={400}>
						<KbNoResultWrapper
							label={t('no_notifications_found')}
						/>
					</Box>
				)}
			</ScrollArea>
		</Box>
	);
};

export default NotificationsMenuListWrapper;

import React, {ReactNode, useRef} from 'react';
import {Box, ScrollArea} from '@mantine/core';
import NotificationsMenuLoading from './notifications-menu-loading';
import useNotificationsList from '@notifications/_lib/notifications-menu/hooks/use-notifications-list';
import NotificationsMenuListHeader from './notifications-menu-list-header';
import NotificationsMenuList from './notifications-menu-list';
import {useTranslations} from 'next-intl';
import {useScroll} from '@bloovo/web-core/hooks';
import {KbNoResultWrapper} from '@bloovo/web-core/ui';

const NotificationsMenuListWrapper = ({
	notificationCounter,
	setNotificationModalContentOpened
}: {
	notificationCounter: number;
	setNotificationModalContentOpened: (opened: boolean) => void;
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

	return (
		<Box w={{base: 300, xs: 375}}>
			<NotificationsMenuListHeader
				notificationCounter={notificationCounter}
				isMarkAsReadShown={!!notificationsDocs?.length}
			/>
			<ScrollArea
				h={{base: 300, sm: 400}}
				mah={{base: 300, sm: 400}}
				type="auto"
				scrollbars="y"
				scrollbarSize={8}
				viewportRef={notificationScrollRef}
				onScrollPositionChange={onBottomScroll}
			>
				{!isLoadingNotification && !!notificationsDocs?.length && (
					<NotificationsMenuList
						notificationsDocs={notificationsDocs}
						isLoadingPaginatedData={isLoadingPaginatedData}
						setNotificationModalContentOpened={
							setNotificationModalContentOpened
						}
					/>
				)}
				{!isLoadingNotification &&
					notificationsDocs &&
					!notificationsDocs?.[0]?.total && (
					<Box h={400}>
						<KbNoResultWrapper
							label={t('no_notifications_found')}
						/>
					</Box>
				)}
				{isLoadingNotification && <NotificationsMenuLoading />}
			</ScrollArea>
		</Box>
	);
};

export default NotificationsMenuListWrapper;

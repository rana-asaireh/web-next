import React, {ReactNode, useState} from 'react';
import {Box, Divider, Text, Flex, ThemeIcon, Title} from '@mantine/core';
import {INotification} from '@notifications/_lib/models/notifications.interface';
import {useLocale, useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getTimeFromNow} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import NotificationsMenuItemContent from './notifications-menu-item-content';
import useNotificationsItem from './hooks/use-notifications-item';

const NotificationsMenuItem = ({
	notification,
	itemIndex,
	parentIndex,
	readNotification
}: {
	notification: INotification;
	itemIndex: number;
	parentIndex: number;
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
	const t = useTranslations('notifications');
	const [isHovered, setIsHovered] = useState(false);
	const locale = useLocale().toLocaleUpperCase() as LanguagesAbbreviations;
	const {
		openNotificationItem,
		isNotificationModalContentOpened,
		closeNotificationModalContent,
		notification_content,
		notification_title,
		seen,
		created_at
	} = useNotificationsItem({
		notification,
		readNotification
	});

	const openNotificationHandler = async () => {
		await openNotificationItem({itemIndex, parentIndex});
	};
	const closeNotificationHandler = async () => {
		closeNotificationModalContent();
	};

	return (
		<>
			<Box
				className="cursor-pointer"
				p="md"
				bg={isHovered ? 'gray.1' : ''}
				onClick={openNotificationHandler}
				onMouseEnter={() => setIsHovered(true)}
				onMouseLeave={() => setIsHovered(false)}
			>
				<Flex gap="sm" direction="column">
					<Flex align="start">
						<Box w={24} h={24}>
							<ThemeIcon
								size={8}
								color={
									!seen
										? LAYOUT_COLORS.SUCCESS_COLOR
										: 'misc.2'
								}
							/>
						</Box>
						<Flex direction="column">
							<Text
								c={!seen ? 'misc.6' : 'misc.3'}
								fw={!seen ? 'bold' : 'normal'}
								size="sm"
							>
								{notification_title}
							</Text>
							<Title>
								<Text
									mt="xs"
									c={!seen ? 'misc.6' : 'misc.3'}
									fw="normal"
									size="sm"
								>
									{getTimeFromNow({
										date: created_at,
										locale
									})}
								</Text>
							</Title>
							{notification?.on_behalf?.full_name && (
								<Text c="warning.5" size="xs">
									{t('on_behalf_of', {
										fullName:
											notification?.on_behalf?.full_name
									})}
								</Text>
							)}
						</Flex>
					</Flex>
				</Flex>
			</Box>
			{isNotificationModalContentOpened && notification_content && (
				<NotificationsMenuItemContent
					isNotificationModalContentOpened={
						isNotificationModalContentOpened
					}
					notification_content={notification_content}
					notification_title={notification_title}
					closeNotificationModalContent={closeNotificationHandler}
				/>
			)}
			<Divider />
		</>
	);
};

export default NotificationsMenuItem;

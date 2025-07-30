import React, {ReactNode} from 'react';
import {Box, Divider, Text, Flex, ThemeIcon, Title} from '@mantine/core';
import {INotification} from '@notifications/_lib/models/notifications.interface';
import {IconBell} from '@tabler/icons-react';
import {useLocale} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getTimeFromNow} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import NotificationsMenuItemContent from './notifications-menu-item-content';
import useNotificationsItem from './hooks/use-notifications-item';

const NotificationsMenuItem = ({
	notification,
	itemIndex,
	parentIndex,
	setNotificationModalContentOpened
}: {
	notification: INotification;
	itemIndex: number;
	parentIndex: number;
	setNotificationModalContentOpened: (opened: boolean) => void;
}): ReactNode => {
	const locale = useLocale().toLocaleUpperCase() as LanguagesAbbreviations;

	const {
		openNotificationItem,
		isNotificationModalContentOpened,
		closeNotificationModalContent,
		content,
		subject
	} = useNotificationsItem({
		notification,
		locale,
		setNotificationModalContentOpened
	});

	const openNotificationHandler = async () => {
		await openNotificationItem({itemIndex, parentIndex});
	};
	const closeNotificationHandler = async () => {
		closeNotificationModalContent();
		setNotificationModalContentOpened(false);
	};

	return (
		<>
			<Box
				className="cursor-pointer"
				p="md"
				bg={
					notification.isRead
						? ''
						: LAYOUT_COLORS?.LIGHT_COLOR_INFO_BG
				}
				onClick={openNotificationHandler}
			>
				<Flex gap="sm">
					<ThemeIcon
						radius="xl"
						size="md"
						bg={LAYOUT_COLORS?.LIGHT_COLOR_INFO_BG}
					>
						<IconBell
							size={20}
							color="var(--mantine-color-info-5)"
						/>
					</ThemeIcon>
					<Title>
						<Text c={LAYOUT_COLORS.HEADING}>{subject}</Text>
						<Text mt="xs" c={LAYOUT_COLORS.HEADING} opacity={0.4}>
							{getTimeFromNow({
								date: notification?.createdAt,
								locale
							})}
						</Text>
					</Title>
				</Flex>
			</Box>
			{isNotificationModalContentOpened && content && (
				<NotificationsMenuItemContent
					isNotificationModalContentOpened={
						isNotificationModalContentOpened
					}
					content={content}
					subject={subject}
					closeNotificationModalContent={closeNotificationHandler}
				/>
			)}
			<Divider />
		</>
	);
};

export default NotificationsMenuItem;

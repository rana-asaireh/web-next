import React, {ReactNode, useState} from 'react';
import {Box, Divider, Text, Flex, ThemeIcon, Title} from '@mantine/core';
import {INotification} from '@notifications/_lib/models/notifications.interface';
import {useLocale} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {getTimeFromNow} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import NotificationsMenuItemContent from './notifications-menu-item-content';
import useNotificationsItem from './hooks/use-notifications-item';

const NotificationsMenuItem = ({
	notification,
	itemIndex,
	parentIndex
	// setNotificationModalContentOpened
}: {
	notification: INotification;
	itemIndex: number;
	parentIndex: number;
	// setNotificationModalContentOpened: (opened: boolean) => void;
}): ReactNode => {
	const [isHovered, setIsHovered] = useState(false);
	const locale = useLocale().toLocaleUpperCase() as LanguagesAbbreviations;
	const {
		openNotificationItem,
		isNotificationModalContentOpened,
		closeNotificationModalContent,
		content,
		subject,
		isRead,
		createdAt
	} = useNotificationsItem({
		notification
		// setNotificationModalContentOpened
	});

	const openNotificationHandler = async () => {
		await openNotificationItem({itemIndex, parentIndex});
	};
	const closeNotificationHandler = async () => {
		closeNotificationModalContent();
		// setNotificationModalContentOpened(false);
	};

	// let backgroundColor = isRead ? '' : LAYOUT_COLORS?.LIGHT_COLOR_INFO_BG;
	// if (isHovered) {
	// 	backgroundColor = LAYOUT_COLORS.GRAY_1;
	// }

	return (
		<>
			<Box
				className="cursor-pointer"
				p="md"
				bg={isHovered ? LAYOUT_COLORS.GRAY_1 : ''}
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
									isRead
										? LAYOUT_COLORS.SUCCESS_COLOR
										: LAYOUT_COLORS.GRAY_1
								}
							/>
						</Box>
						<Flex direction="column">
							<Text
								c={
									isRead
										? LAYOUT_COLORS.HEADING
										: LAYOUT_COLORS.GRAY_1
								}
								fw={isRead ? 700 : 400}
							>
								{subject}
							</Text>
							<Title>
								<Text
									mt="xs"
									c={
										isRead
											? LAYOUT_COLORS.HEADING
											: LAYOUT_COLORS.GRAY_1
									}
								>
									{getTimeFromNow({
										date: createdAt,
										locale
									})}
								</Text>
							</Title>
						</Flex>
					</Flex>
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

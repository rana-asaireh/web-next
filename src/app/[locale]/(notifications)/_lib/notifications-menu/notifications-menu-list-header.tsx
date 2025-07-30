import React, {ReactNode} from 'react';
import {Badge, Flex, Text, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import useNotificationsList from '@notifications/_lib/notifications-menu/hooks/use-notifications-list';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const NotificationsMenuListHeader = ({
	isMarkAsReadShown,
	notificationCounter
}: {
	isMarkAsReadShown: boolean;
	notificationCounter: number;
}): ReactNode => {
	const {markAllNotificationsAsRead} = useNotificationsList();
	const t = useTranslations('notifications');

	return (
		<Flex px="md" pt="lg" pb="md" justify="space-between" align="center">
			<Flex align="center" wrap="nowrap" gap="sm">
				<Title order={5} c={LAYOUT_COLORS.HEADING}>
					{t('title')}
				</Title>
				{!!notificationCounter && (
					<Badge
						variant="filled"
						color={LAYOUT_COLORS.INFO_HEADING}
						p="xs"
						h={20}
						w={20}
					>
						<Text ta="center" tt="none" fw="lighter" size="sm">
							{notificationCounter}
						</Text>
					</Badge>
				)}
			</Flex>

			{isMarkAsReadShown && !!notificationCounter && (
				<Text
					className="cursor-pointer"
					c={LAYOUT_COLORS.INFO_HEADING}
					fw="bold"
					onClick={markAllNotificationsAsRead}
				>
					{t('mark_all_as_read')}
				</Text>
			)}
		</Flex>
	);
};

export default NotificationsMenuListHeader;

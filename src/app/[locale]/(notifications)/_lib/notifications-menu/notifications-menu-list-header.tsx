import React, {ReactNode} from 'react';
import {ActionIcon, Flex, Text, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IconX} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const NotificationsMenuListHeader = ({
	isMarkAsReadShown,
	notificationCounter,
	markAllNotificationsAsRead,
	onCloseDrawer
}: {
	isMarkAsReadShown: boolean;
	notificationCounter: number;
	markAllNotificationsAsRead: () => void;
	onCloseDrawer: () => void;
}): ReactNode => {
	const t = useTranslations('notifications');

	return (
		<Flex px="md" pt="lg" pb="md" justify="space-between" align="center">
			<Flex align="center" wrap="nowrap" gap="sm">
				<Title order={5} c={LAYOUT_COLORS.HEADING}>
					{t('title')}
				</Title>
			</Flex>

			<Flex align="center" gap="sm">
				{isMarkAsReadShown && !!notificationCounter && (
					<Text
						className="cursor-pointer"
						c={LAYOUT_COLORS.INFO_HEADING}
						onClick={markAllNotificationsAsRead}
					>
						{t('mark_all_as_read')}
					</Text>
				)}
				<ActionIcon
					variant="subtle"
					color={LAYOUT_COLORS.INFO_HEADING}
					onClick={onCloseDrawer}
					className="cursor-pointer"
				>
					<IconX size={18} />
				</ActionIcon>
			</Flex>
		</Flex>
	);
};

export default NotificationsMenuListHeader;

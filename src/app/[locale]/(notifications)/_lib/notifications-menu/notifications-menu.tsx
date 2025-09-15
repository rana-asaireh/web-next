import React, {ReactNode, useState} from 'react';
import {
	Indicator,
	Menu,
	MenuDropdown,
	MenuTarget,
	ThemeIcon
} from '@mantine/core';
import {IconBell} from '@tabler/icons-react';
import {COLORS} from '@bloovo/web-core/theme';
import NotificationsMenuListWrapper from './notifications-menu-list-wrapper';
import useNotifications from '@notifications/_lib/notifications-menu/hooks/use-notifications';

const NotificationsMenu = (): ReactNode => {
	const {notificationCounter, isReceivingNotification} = useNotifications();

	const [
		isNotificationModalContentOpened,
		setNotificationModalContentOpened
	] = useState(false);

	return (
		<Menu
			withArrow
			zIndex={120}
			closeOnClickOutside={!isNotificationModalContentOpened}
		>
			<MenuTarget>
				<ThemeIcon
					radius="xl"
					size={35}
					bg="misc.0"
					c="black"
					className="cursor-pointer"
					mt="xs"
				>
					<Indicator
						label={notificationCounter}
						offset={4}
						size={12}
						disabled={!notificationCounter}
						processing={isReceivingNotification}
						color={COLORS.DANGER}
					>
						<IconBell size={23} />
					</Indicator>
				</ThemeIcon>
			</MenuTarget>
			<MenuDropdown p="0">
				<NotificationsMenuListWrapper
					notificationCounter={notificationCounter}
					setNotificationModalContentOpened={
						setNotificationModalContentOpened
					}
				/>
			</MenuDropdown>
		</Menu>
	);
};

export default NotificationsMenu;

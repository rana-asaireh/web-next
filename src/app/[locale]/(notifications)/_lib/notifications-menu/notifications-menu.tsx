import React, {ReactNode, useState} from 'react';
import {Indicator, ThemeIcon} from '@mantine/core';
import {IconBell} from '@tabler/icons-react';
import {COLORS, LAYOUT_COLORS} from '@bloovo/web-core/theme';
import NotificationsMenuListWrapper from './notifications-menu-list-wrapper';
import useNotifications from '@notifications/_lib/notifications-menu/hooks/use-notifications';
import {KbDrawer} from '@bloovo/web-core/ui';

const NotificationsMenu = (): ReactNode => {
	const {notificationCounter, isReceivingNotification} = useNotifications();
	const [drawerOpened, setDrawerOpened] = useState(false);
	// const [setNotificationModalContentOpened] = useState(false);

	return (
		<>
			<ThemeIcon
				size="2.5rem"
				radius="xl"
				bg={LAYOUT_COLORS.LIGHT_COLOR_INFO_BG}
				c={LAYOUT_COLORS.SUB_HEADING}
				className="cursor-pointer"
				onClick={() => setDrawerOpened(true)}
			>
				<Indicator
					label={notificationCounter}
					offset={4}
					size={12}
					disabled={!notificationCounter}
					processing={isReceivingNotification}
					color={COLORS.DANGER}
				>
					<IconBell />
				</Indicator>
			</ThemeIcon>
			<KbDrawer
				opened={drawerOpened}
				onClose={() => setDrawerOpened(false)}
				withHeader={false}
				position="right"
				size="sm"
			>
				<NotificationsMenuListWrapper
					notificationCounter={notificationCounter}
					// setNotificationModalContentOpened={
					// 	setNotificationModalContentOpened
					// }
				/>
			</KbDrawer>
		</>
	);
};

export default NotificationsMenu;

import React, {ReactNode, useEffect, useState} from 'react';
import {Indicator, ThemeIcon} from '@mantine/core';
import {IconBell} from '@tabler/icons-react';
import {COLORS} from '@bloovo/web-core/theme';
import NotificationsMenuListWrapper from './notifications-menu-list-wrapper';
import useNotifications from '@notifications/_lib/notifications-menu/hooks/use-notifications';
import {KbDrawer} from '@bloovo/web-core/ui';

const NotificationsMenu = (): ReactNode => {
	const {notificationCounter, isReceivingNotification, mutate} =
		useNotifications();
	const [drawerOpened, setDrawerOpened] = useState(false);

	useEffect(() => {
		if (!drawerOpened) {
			mutate();
		}
	}, [drawerOpened]);

	return (
		<>
			<ThemeIcon
				radius="xl"
				size={35}
				bg="misc.0"
				c="black"
				onClick={() => setDrawerOpened(true)}
			>
				<Indicator
					offset={4}
					size={12}
					disabled={!notificationCounter || drawerOpened}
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
				/>
			</KbDrawer>
		</>
	);
};

export default NotificationsMenu;

import {ReactNode} from 'react';
import {Indicator, ThemeIcon} from '@mantine/core';
import {IconBell} from '@tabler/icons-react';
import {COLORS} from '@bloovo/web-core/theme';
import NotificationsMenuListWrapper from './notifications-menu-list-wrapper';
import useNotifications from '@notifications/_lib/notifications-menu/hooks/use-notifications';
import {KbDrawer} from '@bloovo/web-core/ui';
import {useDisclosure} from '@mantine/hooks';
import classes from './styles/notifications-menu.module.css';

const NotificationsMenu = (): ReactNode => {
	const {notificationCounter, isReceivingNotification, revalidateUnseenCounter} = useNotifications();
	const [isNotificationDrawerOpened, {open: openNotificationDrawer, close: closeNotificationDrawer}] =
		useDisclosure(false);

	return (
		<>
			<ThemeIcon
				radius="xl"
				size={35}
				bg="misc.0"
				c="black"
				onClick={openNotificationDrawer}
				className="cursor-pointer"
				classNames={{
					root: classes.notificationsMenu
				}}
			>
				{notificationCounter}
				<Indicator
					offset={7}
					size={8}
					disabled={!notificationCounter || isNotificationDrawerOpened}
					color={COLORS.DANGER}
					zIndex={0}
					processing={isReceivingNotification}
				>
					<IconBell />
				</Indicator>
			</ThemeIcon>
			<KbDrawer
				opened={isNotificationDrawerOpened}
				onClose={closeNotificationDrawer}
				withHeader={false}
				position="right"
				size="sm"
			>
				<NotificationsMenuListWrapper
					notificationCounter={notificationCounter}
					revalidateUnseenCounter={revalidateUnseenCounter}
					onCloseDrawer={closeNotificationDrawer}
				/>
			</KbDrawer>
		</>
	);
};

export default NotificationsMenu;

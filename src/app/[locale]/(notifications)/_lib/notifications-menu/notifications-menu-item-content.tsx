import React, {ReactNode} from 'react';
import {Box} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton, KbModal} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';

const NotificationsMenuItemContent = ({
	notification_title,
	notification_content,
	isNotificationModalContentOpened,
	closeNotificationModalContent
}: {
	notification_title: string;
	notification_content: string;
	isNotificationModalContentOpened: boolean;
	closeNotificationModalContent: () => void;
}): ReactNode => {
	const t = useTranslations('notifications');
	const FooterModalButton = () => (
		<KbButton
			schema={{
				label: t('close'),
				variant: 'linkOutline',
				fullWidth: false
			}}
			onClick={closeNotificationModalContent}
		></KbButton>
	);

	return (
		<KbModal
			modalSchema={{
				title: notification_title,
				closeIcon: true,
				footer: FooterModalButton,
				type: 'submit'
			}}
			opened={isNotificationModalContentOpened}
			setOpened={closeNotificationModalContent}
			allowedUserTypes={[USER_TYPE.ADMIN]}
		>
			<Box dangerouslySetInnerHTML={{__html: notification_content}}></Box>
		</KbModal>
	);
};

export default NotificationsMenuItemContent;

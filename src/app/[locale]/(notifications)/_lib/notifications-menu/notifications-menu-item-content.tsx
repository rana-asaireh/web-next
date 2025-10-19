import React, {ReactNode} from 'react';
import {Box} from '@mantine/core';
import {MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';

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
	return (
		<KbModal
			modalSchema={{
				title: notification_title,
				closeIcon: true,
				type: MODAL_TYPE.INFO as TypeModal,
				size: 'lg',
				footer: () => (
					<KbModalFooter
						onCloseModal={closeNotificationModalContent}
					/>
				)
			}}
			onCloseModal={closeNotificationModalContent}
			opened={isNotificationModalContentOpened}
			setOpened={closeNotificationModalContent}
			allowedUserTypes={[USER_TYPE.ADMIN]}
		>
			<Box dangerouslySetInnerHTML={{__html: notification_content}}></Box>
		</KbModal>
	);
};

export default NotificationsMenuItemContent;

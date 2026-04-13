'use client';

import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {KbSafeHtml, MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';
import {IEmailLogDetailsModalProps} from '@system-admin/_lib/models/email-log.interface';

export const EmailLogDetailsModal = ({
	subject,
	templateHtml,
	opened,
	onClose
}: IEmailLogDetailsModalProps): ReactNode => {
	const t = useTranslations('email_log');

	return (
		<KbModal
			modalSchema={{
				title: subject,
				closeIcon: true,
				type: MODAL_TYPE.INFO as TypeModal,
				size: 'lg',
				closeLabel: t('close'),
				footer: () => <KbModalFooter onCloseModal={onClose} />
			}}
			onCloseModal={onClose}
			opened={opened}
			setOpened={onClose}
			allowedUserTypes={[USER_TYPE.SYSTEM]}
		>
			<KbSafeHtml html={templateHtml} />
		</KbModal>
	);
};

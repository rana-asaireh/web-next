'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {IAuditLogChangesModalProps} from '@settings/_lib/models/audit-log.interface';
import {useAuditLogChangesModal} from '@settings/_lib/hooks/audit-log/use-audit-log-changes-modal';
import AuditLogChangesBody from './audit-log-changes-body';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useLocale} from 'next-intl';

const AuditLogChangesModal: React.FC<IAuditLogChangesModalProps> = ({
	opened,
	onClose,
	auditLog,
	isLoading = false,
	allowedUserTypes
}) => {
	const t = useTranslations('audit_log');
	const locale = useLocale();
	const {modelChanges} = useAuditLogChangesModal({auditLog, locale});

	return (
		<KbModal
			opened={opened}
			setOpened={(opened) => !opened && onClose()}
			onCloseModal={onClose}
			allowedUserTypes={allowedUserTypes}
			modalSchema={{
				title: t('changes'),
				size: 'lg',
				type: 'info'
			}}
		>
			<AuditLogChangesBody
				isLoading={isLoading}
				auditLog={auditLog}
				modelChanges={modelChanges}
			/>
		</KbModal>
	);
};

export default AuditLogChangesModal;

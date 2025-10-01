'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbModal} from '@bloovo/web-core/ui';
import {IAuditLogChangesModalProps} from '@settings/_lib/models/audit-log.interface';
import {useAuditLogChangesModal} from '@settings/_lib/hooks/audit-log/use-audit-log-changes-modal';
import AuditLogChangesModalFooter from './audit-log-changes-modal-footer';
import AuditLogChangesBody from './audit-log-changes-body';

const AuditLogChangesModal: React.FC<IAuditLogChangesModalProps> = ({
	opened,
	onClose,
	auditLog,
	isLoading = false,
	allowedUserTypes
}) => {
	const t = useTranslations('audit_log');
	const {modelChanges} = useAuditLogChangesModal({auditLog});

	return (
		<KbModal
			opened={opened}
			setOpened={(opened) => !opened && onClose()}
			onCloseModal={onClose}
			allowedUserTypes={allowedUserTypes}
			modalSchema={{
				title: t('changes'),
				size: 'lg',
				footer: () => (
					<AuditLogChangesModalFooter onCloseModal={onClose} />
				)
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

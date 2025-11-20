'use client';

import React from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {
	IAuditLogChangeMaps,
	IAuditLogChangesModalProps
} from '@settings/_lib/models/audit-log.interface';
import AuditLogChangesModalBody from './audit-log-changes-modal-body';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {getAuditLogChangesItems} from '@settings/_lib/utils/audit-log/audit-log-changes-helpers';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';

const AuditLogChangesModal: React.FC<IAuditLogChangesModalProps> = ({
	opened,
	onClose,
	auditLog,
	isLoading = false,
	setOpened
}) => {
	const locale = useLocale();
	const t = useTranslations('audit_log');
	const modelChanges = getAuditLogChangesItems(
		(auditLog?.changes as IAuditLogChangeMaps) || [],
		locale.toUpperCase() as LanguagesAbbreviations
	);

	return (
		<KbModal
			opened={opened}
			setOpened={setOpened}
			onCloseModal={onClose}
			allowedUserTypes={[]}
			modalSchema={{
				title: t('changes'),
				size: 'lg',
				type: 'info',
				closeIcon: true,
				closeLabel: t('close')
			}}
		>
			<AuditLogChangesModalBody
				isLoading={isLoading}
				modelChanges={modelChanges}
			/>
		</KbModal>
	);
};

export default AuditLogChangesModal;

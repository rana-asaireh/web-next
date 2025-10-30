import React from 'react';
import {IconEye} from '@tabler/icons-react';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {IAuditLog} from '@settings/_lib/models/audit-log.interface';
import {useAuditLogModalChanges} from '@settings/_lib/hooks/audit-log/use-audit-log-modal-changes';
import AuditLogChangesModal from './audit-log-changes-modal';

const AuditLogDetailsModal: React.FC<{auditLog: IAuditLog}> = ({auditLog}) => {
	const {
		isModalOpen,
		isLoading,
		closeModal,
		auditLogWithChanges,
		handleViewChanges,
		setOpened
	} = useAuditLogModalChanges();

	return (
		<>
			<KbCardActionButton
				icon={IconEye}
				color="primary"
				onClick={() => handleViewChanges(auditLog)}
			/>
			<AuditLogChangesModal
				opened={isModalOpen}
				onClose={closeModal}
				auditLog={auditLogWithChanges}
				isLoading={isLoading}
				setOpened={setOpened}
			/>
		</>
	);
};

export default AuditLogDetailsModal;

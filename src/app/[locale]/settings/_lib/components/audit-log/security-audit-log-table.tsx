'use client';

import {IAuditLogTableProps} from '@settings/_lib/models/audit-log.interface';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';
import {useSecurityAuditLogTable} from '@settings/_lib/components/audit-log/hooks/use-security-audit-log-table';
import {useAuditLogModalChanges} from './hooks/use-audit-log-modal-changes';
import AuditLogChangesModal from './audit-log-changes-modal';

const SecurityAuditLogTable: React.FC<IAuditLogTableProps> = ({
	data,
	isLoading
}) => {
	const {
		isModalOpen,
		isLoading: isChangesLoading,
		closeModal,
		auditLogWithChanges,
		handleViewChanges,
		setOpened
	} = useAuditLogModalChanges();
	const {tableHead, tableRows} = useSecurityAuditLogTable({
		data,
		onViewChanges: handleViewChanges
	});

	return (
		<>
			<KbTable
				tableHead={tableHead}
				tableRows={tableRows}
				isLoading={isLoading}
			/>
			<AuditLogChangesModal
				opened={isModalOpen}
				onClose={closeModal}
				auditLog={auditLogWithChanges}
				isLoading={isChangesLoading}
				setOpened={setOpened}
			/>
		</>
	);
};

export default SecurityAuditLogTable;

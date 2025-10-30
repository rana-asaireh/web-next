'use client';

import {IAuditLogTableProps} from '@settings/_lib/models/audit-log.interface';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';
import {useAuditLogTable} from '@settings/_lib/hooks/audit-log/use-audit-log-table';
import AuditLogChangesModal from '@settings/_lib/components/audit-log/audit-log-changes-modal';
import {useAuditLogModalChanges} from '@settings/_lib/hooks/audit-log/use-audit-log-modal-changes';

const AuditLogTable: React.FC<IAuditLogTableProps> = ({data, isLoading}) => {
	const {
		isModalOpen,
		isLoading: isChangesLoading,
		closeModal,
		auditLogWithChanges,
		handleViewChanges,
		setOpened
	} = useAuditLogModalChanges();

	const {tableHead, tableRows} = useAuditLogTable({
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

export default AuditLogTable;

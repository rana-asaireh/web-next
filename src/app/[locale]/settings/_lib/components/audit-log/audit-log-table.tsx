'use client';

import {IAuditLogTableProps} from '@settings/_lib/models/audit-log.interface';
import {useAuditLogTable} from '@settings/_lib/hooks/audit-log/use-audit-log-table';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';

const AuditLogTable: React.FC<IAuditLogTableProps> = ({
	data,
	isLoading,
	onViewChanges
}) => {
	const {tableHead, tableRows} = useAuditLogTable({
		data,
		onViewChanges
	});

	return (
		<KbTable
			tableHead={tableHead}
			tableRows={tableRows}
			isLoading={isLoading}
			striped
			highlightOnHover
		/>
	);
};

export default AuditLogTable;

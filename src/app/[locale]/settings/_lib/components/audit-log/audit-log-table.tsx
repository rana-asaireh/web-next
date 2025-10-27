'use client';

import {IAuditLogTableProps} from '@settings/_lib/models/audit-log.interface';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';
import {useAuditLogTable} from './hooks/use-audit-log-table';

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
		/>
	);
};

export default AuditLogTable;

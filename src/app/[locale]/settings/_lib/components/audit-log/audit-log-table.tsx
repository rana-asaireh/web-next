'use client';

import {IAuditLogTableProps} from '@settings/_lib/models/audit-log.interface';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';
import {useAuditLogTable} from '@settings/_lib/hooks/audit-log/use-audit-log-table';

const AuditLogTable: React.FC<IAuditLogTableProps> = ({data, isLoading}) => {
	const {tableHead, tableRows} = useAuditLogTable({
		data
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

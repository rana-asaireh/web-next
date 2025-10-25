'use client';

import {IAuditLogTableProps} from '@settings/_lib/models/audit-log.interface';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';
import {useSecurityAuditLogTable} from '@settings/_lib/hooks/audit-log/use-security-audit-log-table';

const SecurityAuditLogTable: React.FC<IAuditLogTableProps> = ({
	data,
	isLoading,
	onViewChanges
}) => {
	const {tableHead, tableRows} = useSecurityAuditLogTable({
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

export default SecurityAuditLogTable;

'use client';

import {useAuditLogs} from '../_lib/hooks/audit-log/use-audit-logs';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import AuditLogTable from '../_lib/components/audit-log/audit-log-table';
import AuditLogWarning from '../_lib/components/audit-log/audit-log-warning';

const AuditLogPage = (): React.ReactNode => {
	const {
		data: auditLogs,
		isLoading,
		error
	} = useAuditLogs({
		queryParams: {
			security_change: false
		}
	});

	// For now, we'll use dummy pagination values since we're not implementing pagination yet
	const page = 1;
	const pages = 1;
	const totalDocs = auditLogs?.length || 0;

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={pages}
			error={error}
			totalDocs={totalDocs}
		>
			{auditLogs && auditLogs.length > 0 && <AuditLogWarning />}
			<AuditLogTable data={auditLogs} isLoading={isLoading} />
		</KbPrimaryListLayout>
	);
};
export default AuditLogPage;

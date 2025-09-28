'use client';

import {Text, Loader} from '@mantine/core';
import {useAuditLogs} from '../_lib/hooks/audit-log/use-audit-logs';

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

	if (isLoading) {
		return <Loader size="md" />;
	}

	if (error) {
		return <Text c="red">Error loading audit logs</Text>;
	}

	return (
		<>
			<Text size="xl" fw={600} mb="md">
				Audit Log
			</Text>
			<Text size="sm" c="dimmed" mb="lg">
				Found {auditLogs?.length || 0} audit log entries
			</Text>
			<Text size="sm">
				Data loaded successfully. Ready for UI implementation.
			</Text>
		</>
	);
};
export default AuditLogPage;

'use client';

import {useAuditLogs} from '@settings/_lib/components/audit-log/hooks/use-audit-logs';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import AuditLogWarning from '@settings/_lib/components/audit-log/audit-log-warning';
import {KbTableLoading} from '@bloovo/web-core/ui';
import {Stack} from '@mantine/core';
import {AUDIT_LOG_LINKS} from '@settings/_lib/constants/api';
import AuditLogPagination from '@settings/_lib/components/audit-log/audit-log-pagination';
import SecurityAuditLogTable from '@settings/_lib/components/audit-log/security-audit-log-table';
import {getSecurityAuditLogFilterSchema} from '@settings/_lib/utils/audit-log/audit-log-schema';

const SecurityAuditLogPage = (): React.ReactNode => {
	const {
		data: auditLogs,
		isLoading,
		error,
		handleNextPage,
		handlePrevPage,
		canGoNext,
		canGoPrev
	} = useAuditLogs({isSecureAuditChanges: true});

	// using next_id and prev_id to handle pagination
	const totalDocs = auditLogs?.length || 0;

	return (
		<>
			<KbPrimaryListLayout
				isLoading={isLoading}
				page={1}
				pages={1}
				error={error}
				totalDocs={totalDocs}
				filterSchemaProps={{
					filterSchema: getSecurityAuditLogFilterSchema(),
					apiLink: AUDIT_LOG_LINKS.GET_AUDIT_LOGS_SECURITY
				}}
				contentLoading={<KbTableLoading />}
				numberOfRightActions={0}
			>
				<Stack gap="md">
					{auditLogs && auditLogs.length > 0 && <AuditLogWarning />}
					<SecurityAuditLogTable
						data={auditLogs}
						isLoading={isLoading}
					/>

					{/* Pagination Buttons */}
					{!isLoading && !!totalDocs && (
						<AuditLogPagination
							isLoading={isLoading}
							canGoNext={canGoNext}
							canGoPrev={canGoPrev}
							onNext={handleNextPage}
							onPrev={handlePrevPage}
						/>
					)}
				</Stack>
			</KbPrimaryListLayout>
		</>
	);
};
export default SecurityAuditLogPage;

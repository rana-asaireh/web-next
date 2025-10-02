'use client';

import {useAuditLogs} from '@settings/_lib/hooks/audit-log/use-audit-logs';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import AuditLogWarning from '@settings/_lib/components/audit-log/audit-log-warning';
import AuditLogChangesModal from '@settings/_lib/components/audit-log/audit-log-changes-modal';
import {KbTableLoading} from '@bloovo/web-core/ui';
import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {getAuditLogFilterSchema} from '@settings/_lib/utils/audit-log-schema';
import {AUDIT_LOG_LINKS} from '@settings/_lib/constants/api';
import AuditLogPagination from '@settings/_lib/components/audit-log/audit-log-pagination';
import SecurityAuditLogTable from '@settings/_lib/components/audit-log/security-audit-log-table';
import {useAuditLogChanges} from '@settings/_lib/hooks/audit-log/use-audit-log-changes';

const SecurityAuditLogPage = (): React.ReactNode => {
	const t = useTranslations('audit_log');
	const {
		data: auditLogs,
		isLoading,
		error,
		handleNextPage,
		handlePrevPage,
		canGoNext,
		canGoPrev
	} = useAuditLogs({
		queryParams: {
			security_change: true
		}
	});

	const {
		isModalOpen,
		isLoading: isChangesLoading,
		closeModal,
		auditLogWithChanges,
		handleViewChanges
	} = useAuditLogChanges();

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
					filterSchema: getAuditLogFilterSchema({
						isSecurity: true,
						t
					}),
					apiLink: AUDIT_LOG_LINKS.GET_AUDIT_LOGS
				}}
				contentLoading={<KbTableLoading />}
				numberOfRightActions={0}
			>
				<Stack gap="md">
					{auditLogs && auditLogs.length > 0 && <AuditLogWarning />}
					<SecurityAuditLogTable
						data={auditLogs}
						isLoading={isLoading}
						onViewChanges={handleViewChanges}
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

			<AuditLogChangesModal
				opened={isModalOpen}
				onClose={closeModal}
				auditLog={auditLogWithChanges}
				isLoading={isChangesLoading}
				allowedUserTypes={[]}
			/>
		</>
	);
};
export default SecurityAuditLogPage;

'use client';

import {useAuditLogs} from '../_lib/hooks/audit-log/use-audit-logs';
import {useAuditLogChanges} from '../_lib/hooks/audit-log/use-audit-log-changes';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import AuditLogTable from '../_lib/components/audit-log/audit-log-table';
import AuditLogWarning from '../_lib/components/audit-log/audit-log-warning';
import AuditLogChangesModal from '../_lib/components/audit-log/audit-log-changes-modal';
import {KbTableLoading} from '@bloovo/web-core/ui';
import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {getAuditLogFilterSchema} from '../_lib/utils/audit-log-schema';
import {AUDIT_LOG_LINKS} from '../_lib/constants/api';
import AuditLogPagination from '../_lib/components/audit-log/audit-log-pagination';

const AuditLogPage = (): React.ReactNode => {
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
			security_change: false
		}
	});

	const {
		isModalOpen,
		isLoading: isChangesLoading,
		closeModal,
		auditLogWithChanges,
		handleViewChanges
	} = useAuditLogChanges();

	// For now, we'll use dummy pagination values since we're not implementing pagination yet
	const page = 1;
	const pages = 1;
	const totalDocs = auditLogs?.length || 0;

	return (
		<>
			<KbPrimaryListLayout
				isLoading={isLoading}
				page={page}
				pages={pages}
				error={error}
				totalDocs={totalDocs}
				filterSchemaProps={{
					filterSchema: getAuditLogFilterSchema({
						isSecurity: false,
						t
					}),
					apiLink: AUDIT_LOG_LINKS.GET_AUDIT_LOGS
				}}
				contentLoading={<KbTableLoading />}
				numberOfRightActions={0}
			>
				<Stack gap="md">
					{auditLogs && auditLogs.length > 0 && <AuditLogWarning />}
					<AuditLogTable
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
export default AuditLogPage;

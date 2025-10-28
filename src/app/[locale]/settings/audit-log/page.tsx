'use client';

import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import AuditLogTable from '@settings/_lib/components/audit-log/audit-log-table';
import AuditLogWarning from '@settings/_lib/components/audit-log/audit-log-warning';
import {KbTableLoading} from '@bloovo/web-core/ui';
import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {getAuditLogFilterSchema} from '@/app/[locale]/settings/_lib/utils/audit-log/audit-log-schema';
import {AUDIT_LOG_LINKS} from '@settings/_lib/constants/api';
import AuditLogPagination from '@settings/_lib/components/audit-log/audit-log-pagination';
import {useAuditLogs} from '../_lib/components/audit-log/hooks/use-audit-logs';

const AuditLogPage = (): React.ReactNode => {
	const t = useTranslations('audit_log');
	const {
		data: auditLogs,
		isLoading,
		error,
		handleNextPage,
		handlePrevPage,
		canGoNext,
		canGoPrev,
		totalDocs
	} = useAuditLogs({isSecureAuditChanges: false});

	return (
		<>
			<KbPrimaryListLayout
				isLoading={isLoading}
				error={error}
				totalDocs={totalDocs}
				filterSchemaProps={{
					filterSchema: getAuditLogFilterSchema({
						t
					}),
					apiLink: `${AUDIT_LOG_LINKS.GET_AUDIT_LOGS}`
				}}
				contentLoading={<KbTableLoading />}
				numberOfRightActions={0}
				searchCustomConfigs={{
					customSearchKey: 'query'
				}}
			>
				<Stack gap="md">
					{auditLogs && auditLogs.length > 0 && <AuditLogWarning />}
					<AuditLogTable data={auditLogs} isLoading={isLoading} />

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
export default AuditLogPage;

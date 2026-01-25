'use client';

import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import AuditLogWarning from '@settings/_lib/components/audit-log/audit-log-warning';
import {IKbTableBodyRow, IKbTableHead, KbTableLoading} from '@bloovo/web-core/ui';
import {Stack} from '@mantine/core';
import {AUDIT_LOG_API_LINKS} from '@settings/_lib/constants/api';
import AuditLogPagination from '@settings/_lib/components/audit-log/audit-log-pagination';
import {
	getSecurityAuditLogFilterSchema,
	getSecurityAuditLogTableHeaderSchema
} from '@settings/_lib/utils/audit-log/audit-log-schema';
import {useAuditLogs} from '@settings/_lib/hooks/audit-log/use-audit-logs';
import {getSecurityAuditLogTableRowSchema} from '@settings/_lib/utils/audit-log/security-audit-log-table-row-schema';
import {useLocale, useTranslations} from 'next-intl';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';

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
	const t = useTranslations('audit_log');
	const locale = useLocale();
	const tableHead: IKbTableHead = getSecurityAuditLogTableHeaderSchema({t});
	const tableRows: IKbTableBodyRow = getSecurityAuditLogTableRowSchema({
		auditLogs: auditLogs || [],
		t,
		locale
	});
	// using next_id and prev_id to handle pagination
	const totalDocs = auditLogs?.length || 0;

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={1}
			pages={1}
			error={error}
			totalDocs={totalDocs}
			filterSchemaProps={{
				filterSchema: getSecurityAuditLogFilterSchema({t}),
				apiLink: AUDIT_LOG_API_LINKS.GET_AUDIT_LOGS_SECURITY
			}}
			contentLoading={<KbTableLoading />}
			numberOfRightActions={0}
			searchCustomConfigs={{
				customSearchKey: 'query'
			}}
			searchResetConfig={{
				keysToRevalidate: [AUDIT_LOG_API_LINKS.GET_AUDIT_LOGS_SECURITY]
			}}
		>
			<Stack gap="md">
				{auditLogs && auditLogs.length > 0 && <AuditLogWarning />}
				<KbTable tableHead={tableHead} tableRows={tableRows} isLoading={isLoading} />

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
	);
};
export default SecurityAuditLogPage;

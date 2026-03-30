'use client';

import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import AuditLogWarning from '@settings/_lib/components/audit-log/audit-log-warning';
import {IKbTableBodyRow, IKbTableHead} from '@bloovo/web-core/ui';
import {Stack} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {getAuditLogFilterSchema, getAuditLogTableHeaderSchema} from '@settings/_lib/utils/audit-log/audit-log-schema';
import {AUDIT_LOG_API_LINKS} from '@settings/_lib/constants/api';
import AuditLogPagination from '@settings/_lib/components/audit-log/audit-log-pagination';
import {useAuditLogs} from '@settings/_lib/hooks/audit-log/use-audit-logs';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';
import {getAuditLogTableRowSchema} from '@settings/_lib/utils/audit-log/audit-log-table-row-schema';
import AuditLogLoading from '@settings/_lib/components/audit-log/audit-log-loading';

const AuditLogPage = (): React.ReactNode => {
	const t = useTranslations('audit_log');
	const locale = useLocale();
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

	const tableHead: IKbTableHead = getAuditLogTableHeaderSchema({t});

	const tableRows: IKbTableBodyRow = getAuditLogTableRowSchema({
		auditLogs: auditLogs || [],
		t,
		locale
	});

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			error={error}
			totalDocs={totalDocs}
			filterSchemaProps={{
				filterSchema: getAuditLogFilterSchema({
					t
				}),
				apiLink: `${AUDIT_LOG_API_LINKS.GET_AUDIT_LOGS}`
			}}
			contentLoading={<AuditLogLoading />}
			numberOfRightActions={0}
			searchCustomConfigs={{
				customSearchKey: 'query'
			}}
			searchResetConfig={{
				keysToRevalidate: [AUDIT_LOG_API_LINKS.GET_AUDIT_LOGS]
			}}
			updateOnSubmit={true}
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
export default AuditLogPage;

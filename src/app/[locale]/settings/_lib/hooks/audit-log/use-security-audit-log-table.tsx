import {useTranslations, useLocale} from 'next-intl';
import {
	IUseAuditLogTable,
	IUseAuditLogTableProps
} from '@settings/_lib/models/audit-log.interface';
import {IKbTableBodyRow, IKbTableHead} from '@bloovo/web-core/ui';
import {getSecurityAuditLogTableHeaderSchema} from '../../utils/audit-log-schema';
import {getSecurityAuditLogTableRowSchema} from '@settings/_lib/utils/security-audit-log-table-row-schema';

export const useSecurityAuditLogTable = ({
	data,
	onViewChanges
}: IUseAuditLogTableProps): IUseAuditLogTable => {
	const t = useTranslations('audit_log');
	const locale = useLocale();

	const tableHead: IKbTableHead = getSecurityAuditLogTableHeaderSchema({t});

	const tableRows: IKbTableBodyRow = getSecurityAuditLogTableRowSchema({
		auditLogs: data || [],
		t,
		locale,
		onViewChanges
	});

	return {
		tableHead,
		// processedData,
		tableRows,
		t,
		locale
	};
};

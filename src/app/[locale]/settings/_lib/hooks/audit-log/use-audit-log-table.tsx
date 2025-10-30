import {useTranslations, useLocale} from 'next-intl';
import {IKbTableBodyRow, IKbTableHead} from '@bloovo/web-core/ui';
import {getAuditLogTableHeaderSchema} from '@/app/[locale]/settings/_lib/utils/audit-log/audit-log-schema';
import {getAuditLogTableRowSchema} from '@settings/_lib/utils/audit-log/audit-log-table-row-schema';
import {
	IUseAuditLogTable,
	IUseAuditLogTableProps
} from '@settings/_lib/models/audit-log.interface';

/**
 * Prepares table configuration and derived row fields for the audit log list UI.
 * Formats date/time for display and wires row-level action handlers.
 *
 * @param data - Raw audit log records used to render rows.
 * @returns IUseAuditLogTable containing tableHead, tableRows.
 */
export const useAuditLogTable = ({
	data
}: IUseAuditLogTableProps): IUseAuditLogTable => {
	const t = useTranslations('audit_log');
	const locale = useLocale();

	const tableHead: IKbTableHead = getAuditLogTableHeaderSchema({t});

	const tableRows: IKbTableBodyRow = getAuditLogTableRowSchema({
		auditLogs: data || [],
		t,
		locale
	});

	return {
		tableHead,
		tableRows
	};
};

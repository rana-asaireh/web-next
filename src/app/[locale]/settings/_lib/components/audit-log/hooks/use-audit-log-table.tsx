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
 * @param onViewChanges - Callback to preview a record's detailed changes.
 * @returns IUseAuditLogTable containing tableHead, processedData, and i18n helpers.
 */
export const useAuditLogTable = ({
	data,
	onViewChanges
}: IUseAuditLogTableProps): IUseAuditLogTable => {
	const t = useTranslations('audit_log');
	const locale = useLocale();

	/**
	 * Formats a date-like input into localized date and meridiem time text.
	 *
	 * @param dateString - Input date/time value.
	 * @param locale - BCP-47 locale string used for formatting.
	 * @returns Localized date-time label.
	 */

	const tableHead: IKbTableHead = getAuditLogTableHeaderSchema({t});

	const tableRows: IKbTableBodyRow = getAuditLogTableRowSchema({
		auditLogs: data || [],
		t,
		locale,
		onViewChanges
	});

	return {
		tableHead,
		tableRows,
		t,
		locale
	};
};

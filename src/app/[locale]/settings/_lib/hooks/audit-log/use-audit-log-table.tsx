import {useTranslations, useLocale} from 'next-intl';
import {IKbTableBodyRow, IKbTableHead} from '@bloovo/web-core/ui';
import {formatDateTime} from '@bloovo/web-core/utils';
import {getAuditLogTableHeaderSchema} from '@settings/_lib/utils/audit-log-schema';
import {getAuditLogTableRowSchema} from '@settings/_lib/utils/audit-log-table-row-schema';
import {
	IUseAuditLogTable,
	IUseAuditLogTableProps
} from '@settings/_lib/models/audit-log.interface';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';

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

	const processedData =
		data?.map((auditLog) => {
			const dateToShow = auditLog.created_at
				? formatDateTime({
					locale: locale.toUpperCase() as LanguagesAbbreviations,
					date: new Date(auditLog.created_at)
				})
				: '';

			const moduleName = auditLog.report_name
				? `${auditLog.object_name} - ${t(auditLog.report_name)}`
				: auditLog.object_name;

			const handleViewChanges = () => {
				if (onViewChanges) {
					onViewChanges(auditLog);
				}
			};

			return {
				auditLog,
				dateToShow,
				moduleName,
				handleViewChanges
			};
		}) || [];

	const tableRows: IKbTableBodyRow = getAuditLogTableRowSchema({
		processedData,
		t
	});

	return {
		tableHead,
		processedData,
		tableRows,
		t,
		locale
	};
};

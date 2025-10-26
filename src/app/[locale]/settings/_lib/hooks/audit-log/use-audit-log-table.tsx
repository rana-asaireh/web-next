import {useTranslations, useLocale} from 'next-intl';
import {IKbTableBodyRow, IKbTableHead} from '@bloovo/web-core/ui';
import {formatDate, getMeridiemTime} from '@bloovo/web-core/utils';
import {getAuditLogTableHeaderSchema} from '@settings/_lib/utils/audit-log-schema';
import {getAuditLogTableRowSchema} from '@settings/_lib/utils/audit-log-table-row-schema';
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
	const formatDateTimeCustom = ({
		dateString,
		locale
	}: {
		dateString: string | Date;
		locale: string;
	}): string => {
		const date = new Date(dateString);

		const formattedDate = formatDate({
			dateString: date,
			locale
		});

		const formattedTime = getMeridiemTime({
			date: date,
			locale: locale.toUpperCase() as 'EN' | 'AR',
			timeZone: 'Asia/Riyadh' // UTC+3 timezone
		});

		return `${formattedDate} ${formattedTime}`;
	};

	const tableHead: IKbTableHead = getAuditLogTableHeaderSchema({t});

	const processedData =
		data?.map((auditLog) => {
			const formattedDate = auditLog.created_at
				? formatDateTimeCustom({
					dateString: auditLog.created_at.toString(),
					locale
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
				formattedDate,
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

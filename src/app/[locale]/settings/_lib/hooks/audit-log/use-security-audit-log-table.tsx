import {useTranslations, useLocale} from 'next-intl';
import {
	IUseAuditLogTable,
	IUseAuditLogTableProps
} from '@settings/_lib/models/audit-log.interface';
import {IKbTableBodyRow, IKbTableHead} from '@bloovo/web-core/ui';
import {formatDate, getMeridiemTime} from '@bloovo/web-core/utils';
import {getSecurityAuditLogTableHeaderSchema} from '../../utils/audit-log-schema';
import {getSecurityAuditLogTableRowSchema} from '@settings/_lib/utils/security-audit-log-table-row-schema';

export const useSecurityAuditLogTable = ({
	data,
	onViewChanges
}: IUseAuditLogTableProps): IUseAuditLogTable => {
	const t = useTranslations('audit_log');
	const locale = useLocale();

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
			timeZone: 'Asia/Riyadh'
		});

		return `${formattedDate} ${formattedTime}`;
	};

	const tableHead: IKbTableHead = getSecurityAuditLogTableHeaderSchema({t});

	const processedData =
		data?.map((auditLog) => {
			const formattedDate = auditLog.created_at
				? formatDateTimeCustom({
					dateString: auditLog.created_at.toString(),
					locale
				})
				: '';

			const handleViewChanges = () => {
				if (onViewChanges) {
					onViewChanges(auditLog);
				}
			};

			return {
				auditLog,
				formattedDate,
				moduleName: '',
				handleViewChanges
			};
		}) || [];

	const tableRows: IKbTableBodyRow = getSecurityAuditLogTableRowSchema({
		processedData,
		t,
		locale
	});

	return {
		tableHead,
		processedData,
		tableRows,
		t,
		locale
	};
};

import {useTranslations, useLocale} from 'next-intl';
import {IAuditLog, IUseAuditLogTable} from '../../models/audit-log.interface';
import {IKbTableHead} from '@bloovo/web-core/ui';
import {formatDate, getMeridiemTime} from '@bloovo/web-core/utils';

interface IUseAuditLogTableProps {
	data?: IAuditLog[];
	onViewChanges?: (auditLog: IAuditLog) => void;
}

export const useAuditLogTable = ({
	data,
	onViewChanges
}: IUseAuditLogTableProps): IUseAuditLogTable => {
	const t = useTranslations('audit_log');
	const locale = useLocale();

	const formatDateTimeCustom = (
		dateString: string | Date,
		locale: string
	): string => {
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

	// Table header configuration
	const tableHead: IKbTableHead = [
		{key: 'date_time', value: t('date_and_time')},
		{key: 'user_type', value: t('user_type')},
		{key: 'user_name', value: t('user_name')},
		{key: 'email', value: t('email_user')},
		{key: 'ip_address', value: t('addres_ip')},
		{key: 'action_type', value: t('action_type')},
		{key: 'module', value: t('module')},
		{key: 'changes', value: t('changes')}
	];

	// Transform audit log data to processed data
	const processedData =
		data?.map((auditLog) => {
			// Format the date as "28 September, 2025 12:33 PM"
			const formattedDate = auditLog.created_at
				? formatDateTimeCustom(auditLog.created_at.toString(), locale)
				: '--';

			// Format the module name (handle report_name if present)
			const moduleName = auditLog.report_name
				? `${auditLog.object_name} - ${t(auditLog.report_name)}`
				: auditLog.object_name;

			// Handle View Changes button click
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

	return {
		tableHead,
		processedData,
		t,
		locale
	};
};

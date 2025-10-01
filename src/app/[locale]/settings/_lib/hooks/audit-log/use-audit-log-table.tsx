import {useTranslations, useLocale} from 'next-intl';
import {
	IUseAuditLogTable,
	IUseAuditLogTableProps
} from '@settings/_lib/models/audit-log.interface';
import {IKbTableHead} from '@bloovo/web-core/ui';
import {formatDate, getMeridiemTime} from '@bloovo/web-core/utils';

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

	const tableHead: IKbTableHead = [
		{key: 'date_time', value: t('date_and_time')},
		{key: 'user_type', value: t('user_type')},
		{key: 'user_name', value: t('user_name')},
		{key: 'email', value: t('email_user')},
		{key: 'ip_address', value: t('ip_address')},
		{key: 'action_type', value: t('action_type')},
		{key: 'module', value: t('module')},
		{key: 'changes', value: t('changes')}
	];

	const processedData =
		data?.map((auditLog) => {
			const formattedDate = auditLog.created_at
				? formatDateTimeCustom(auditLog.created_at.toString(), locale)
				: '--';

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

	return {
		tableHead,
		processedData,
		t,
		locale
	};
};

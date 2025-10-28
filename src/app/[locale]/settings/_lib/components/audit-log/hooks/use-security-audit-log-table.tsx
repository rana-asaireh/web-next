import {useTranslations, useLocale} from 'next-intl';
import {
	IUseAuditLogTable,
	IUseAuditLogTableProps
} from '@settings/_lib/models/audit-log.interface';
import {IKbTableBodyRow, IKbTableHead} from '@bloovo/web-core/ui';
import {getSecurityAuditLogTableRowSchema} from '@/app/[locale]/settings/_lib/utils/audit-log/security-audit-log-table-row-schema';
import {getSecurityAuditLogTableHeaderSchema} from '@settings/_lib/utils/audit-log/audit-log-schema';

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
		tableRows,
		t,
		locale
	};
};

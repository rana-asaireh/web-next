import {IconEye} from '@tabler/icons-react';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {
	IKbTableBodyRow,
	KbCardActionButton,
	KbTruncatedText
} from '@bloovo/web-core/ui';
import {
	IAuditLog,
	IGetAuditLogTableRowSchemaProps
} from '@settings/_lib/models/audit-log.interface';
import {formatDateTime} from '@bloovo/web-core/utils';

export const getAuditLogTableRowSchema = ({
	auditLogs,
	t,
	locale,
	onViewChanges
}: IGetAuditLogTableRowSchemaProps): IKbTableBodyRow =>
	auditLogs?.map((auditLog: IAuditLog) => {
		const {user, ip, operation, created_at, report_name, object_name} =
			auditLog;
		const dateToShow = created_at
			? formatDateTime({
				locale: locale.toUpperCase() as LanguagesAbbreviations,
				date: new Date(created_at)
			})
			: '';
		const moduleName = report_name
			? `${object_name} - ${t(report_name)}`
			: object_name;

		const handleViewChanges = () => {
			if (onViewChanges) {
				onViewChanges(auditLog);
			}
		};
		const {type, full_name, email} = user ?? {};

		return [
			{
				key: 'date_time',
				value: (
					<KbTruncatedText
						tooltipText={dateToShow}
						textSchema={{
							size: 'md',
							c: 'misc.4'
						}}
					>
						{dateToShow}
					</KbTruncatedText>
				)
			},
			{
				key: 'user_type',
				value: (
					<KbTruncatedText
						tooltipText={type || ''}
						textSchema={{
							size: 'md',
							c: 'misc.4'
						}}
					>
						{type || ''}
					</KbTruncatedText>
				)
			},
			{
				key: 'user_name',
				value: (
					<KbTruncatedText
						tooltipText={full_name || ''}
						textSchema={{
							size: 'md',
							c: 'misc.4',
							maw: 150,
							miw: 150
						}}
					>
						{full_name || ''}
					</KbTruncatedText>
				)
			},
			{
				key: 'email',
				value: (
					<KbTruncatedText
						tooltipText={email || ''}
						textSchema={{
							size: 'md',
							c: 'misc.4',
							maw: 150,
							miw: 150
						}}
					>
						{email || ''}
					</KbTruncatedText>
				)
			},
			{
				key: 'ip_address',
				value: (
					<KbTruncatedText
						tooltipText={ip || ''}
						textSchema={{
							size: 'md',
							c: 'misc.4'
						}}
					>
						{ip || ''}
					</KbTruncatedText>
				)
			},
			{
				key: 'action_type',
				value: (
					<KbTruncatedText
						tooltipText={t(operation)}
						textSchema={{
							size: 'md',
							c: 'misc.4'
						}}
					>
						{t(operation)}
					</KbTruncatedText>
				)
			},
			{
				key: 'module',
				value: (
					<KbTruncatedText
						tooltipText={moduleName}
						textSchema={{
							size: 'md',
							c: 'misc.4',
							maw: 150,
							miw: 150
						}}
					>
						{moduleName}
					</KbTruncatedText>
				)
			},
			{
				key: 'changes',
				value: (
					<KbCardActionButton
						icon={IconEye}
						color="primary"
						onClick={handleViewChanges}
					/>
				)
			}
		];
	}) || [];

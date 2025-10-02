'use client';

import {IconEye} from '@tabler/icons-react';
import {IAuditLogTableProps} from '@settings/_lib/models/audit-log.interface';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';
import {useSecurityAuditLogTable} from '@settings/_lib/hooks/audit-log/use-security-audit-log-table';
import {formatDate} from '@bloovo/web-core/utils';

const SecurityAuditLogTable: React.FC<IAuditLogTableProps> = ({
	data,
	isLoading,
	onViewChanges
}) => {
	const {tableHead, processedData, t} = useSecurityAuditLogTable({
		data,
		onViewChanges
	});

	const processedTableRows =
		processedData?.map(({auditLog, formattedDate, handleViewChanges}) => {
			const {user, ip, operation, summary} = auditLog;
			const {
				email,
				login_count,
				last_login_date,
				multi_factor_authentication_enabled
			} = user ?? {};

			const lastLoginFormatted = last_login_date
				? (formatDate({
					dateString: new Date(last_login_date),
					locale: 'en'
				}) as string)
				: '--';

			const mfaText = multi_factor_authentication_enabled
				? t('enabled')
				: t('disabled');

			return [
				{
					key: 'date_time',
					value: (
						<KbTruncatedText
							tooltipText={formattedDate}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 120
							}}
						>
							{formattedDate}
						</KbTruncatedText>
					)
				},
				{
					key: 'user_email',
					value: (
						<KbTruncatedText
							tooltipText={email || '--'}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 120
							}}
						>
							{email || '--'}
						</KbTruncatedText>
					)
				},
				{
					key: 'action_type',
					value: (
						<KbTruncatedText
							tooltipText={t(operation)}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 120
							}}
						>
							{t(operation)}
						</KbTruncatedText>
					)
				},
				{
					key: 'ip_address',
					value: (
						<KbTruncatedText
							tooltipText={ip || '--'}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 120
							}}
						>
							{ip || '--'}
						</KbTruncatedText>
					)
				},
				{
					key: 'login_count',
					value: (
						<KbTruncatedText
							tooltipText={`${login_count ?? '--'}`}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 120
							}}
						>
							{login_count ?? '--'}
						</KbTruncatedText>
					)
				},
				{
					key: 'last_login_date',
					value: (
						<KbTruncatedText
							tooltipText={lastLoginFormatted}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 120
							}}
						>
							{lastLoginFormatted}
						</KbTruncatedText>
					)
				},
				{
					key: 'mfa_status',
					value: (
						<KbTruncatedText
							tooltipText={mfaText}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 120
							}}
						>
							{mfaText}
						</KbTruncatedText>
					)
				},
				{
					key: 'changes_summary',
					value: (
						<KbTruncatedText
							tooltipText={summary || '--'}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 120
							}}
						>
							{summary || '--'}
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

	return (
		<KbTable
			tableHead={tableHead}
			tableRows={processedTableRows}
			isLoading={isLoading}
			striped
			highlightOnHover
		/>
	);
};

export default SecurityAuditLogTable;

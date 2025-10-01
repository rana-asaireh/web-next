'use client';

import {IconEye} from '@tabler/icons-react';
import {IAuditLogTableProps} from '@settings/_lib/models/audit-log.interface';
import {KbTable, KbCardActionButton} from '@bloovo/web-core/ui';
import {useAuditLogTable} from '@settings/_lib/hooks/audit-log/use-audit-log-table';
import {KbTruncatedText} from '@bloovo/web-core/ui';

const AuditLogTable: React.FC<IAuditLogTableProps> = ({
	data,
	isLoading,
	onViewChanges
}) => {
	const {tableHead, processedData, t} = useAuditLogTable({
		data,
		onViewChanges
	});

	const processedTableRows =
		processedData?.map(
			({auditLog, formattedDate, moduleName, handleViewChanges}) => [
				{
					key: 'date_time',
					value: (
						<KbTruncatedText
							tooltipText={formattedDate}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 150
							}}
						>
							{formattedDate}
						</KbTruncatedText>
					)
				},
				{
					key: 'user_type',
					value: (
						<KbTruncatedText
							tooltipText={auditLog.user?.type || '--'}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 150
							}}
						>
							{auditLog.user?.type || '--'}
						</KbTruncatedText>
					)
				},
				{
					key: 'user_name',
					value: (
						<KbTruncatedText
							tooltipText={auditLog.user?.full_name || '--'}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 150
							}}
						>
							{auditLog.user?.full_name || '--'}
						</KbTruncatedText>
					)
				},
				{
					key: 'email',
					value: (
						<KbTruncatedText
							tooltipText={auditLog.user?.email || '--'}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 150
							}}
						>
							{auditLog.user?.email || '--'}
						</KbTruncatedText>
					)
				},
				{
					key: 'ip_address',
					value: (
						<KbTruncatedText
							tooltipText={auditLog.ip || '--'}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 150
							}}
						>
							{auditLog.ip || '--'}
						</KbTruncatedText>
					)
				},
				{
					key: 'action_type',
					value: (
						<KbTruncatedText
							tooltipText={t(auditLog.operation)}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 150
							}}
						>
							{t(auditLog.operation)}
						</KbTruncatedText>
					)
				},
				{
					key: 'module',
					value: (
						<KbTruncatedText
							tooltipText={moduleName}
							textSchema={{
								size: '16px',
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
							tooltipTitle="View Changes"
						/>
					)
				}
			]
		) || [];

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

export default AuditLogTable;

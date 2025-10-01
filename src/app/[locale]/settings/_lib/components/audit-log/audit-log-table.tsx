'use client';

import {IconEye} from '@tabler/icons-react';
import {IAuditLogTableProps} from '@settings/_lib/models/audit-log.interface';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {useAuditLogTable} from '@settings/_lib/hooks/audit-log/use-audit-log-table';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';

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
			({auditLog, formattedDate, moduleName, handleViewChanges}) => {
				const {user, ip, operation} = auditLog;
				const {type, full_name, email} = user ?? {};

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
								tooltipText={type || '--'}
								textSchema={{
									size: '16px',
									c: 'misc.4',
									maw: 150,
									miw: 150
								}}
							>
								{type || '--'}
							</KbTruncatedText>
						)
					},
					{
						key: 'user_name',
						value: (
							<KbTruncatedText
								tooltipText={full_name || '--'}
								textSchema={{
									size: '16px',
									c: 'misc.4',
									maw: 150,
									miw: 150
								}}
							>
								{full_name || '--'}
							</KbTruncatedText>
						)
					},
					{
						key: 'email',
						value: (
							<KbTruncatedText
								tooltipText={email || '--'}
								textSchema={{
									size: '16px',
									c: 'misc.4',
									maw: 150,
									miw: 150
								}}
							>
								{email || '--'}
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
									miw: 150
								}}
							>
								{ip || '--'}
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
									miw: 150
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
							/>
						)
					}
				];
			}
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

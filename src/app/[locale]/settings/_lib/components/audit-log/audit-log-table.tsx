'use client';

import {Text, Tooltip} from '@mantine/core';
import {IconEye} from '@tabler/icons-react';
import {IAuditLog} from '../../models/audit-log.interface';
import {KbTable, KbCardActionButton} from '@bloovo/web-core/ui';
import {useAuditLogTable} from '../../hooks/audit-log/use-audit-log-table';

interface IAuditLogTableProps {
	data?: IAuditLog[];
	isLoading?: boolean;
	onViewChanges?: (auditLog: IAuditLog) => void;
}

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
						<Tooltip label={formattedDate}>
							<Text
								size="16px"
								c="success"
								style={{
									whiteSpace: 'nowrap',
									overflow: 'hidden',
									textOverflow: 'ellipsis'
								}}
							>
								{formattedDate}
							</Text>
						</Tooltip>
					)
				},
				{
					key: 'user_type',
					value: (
						<Tooltip label={auditLog.user?.type || '--'}>
							<Text
								size="16px"
								c="success"
								style={{
									whiteSpace: 'nowrap',
									overflow: 'hidden',
									textOverflow: 'ellipsis'
								}}
							>
								{auditLog.user?.type || '--'}
							</Text>
						</Tooltip>
					)
				},
				{
					key: 'user_name',
					value: (
						<Tooltip label={auditLog.user?.full_name || '--'}>
							<Text
								size="16px"
								c="success"
								style={{
									whiteSpace: 'nowrap',
									overflow: 'hidden',
									textOverflow: 'ellipsis'
								}}
							>
								{auditLog.user?.full_name || '--'}
							</Text>
						</Tooltip>
					)
				},
				{
					key: 'email',
					value: (
						<Tooltip label={auditLog.user?.email || '--'}>
							<Text
								size="16px"
								c="success"
								style={{
									whiteSpace: 'nowrap',
									overflow: 'hidden',
									textOverflow: 'ellipsis'
								}}
							>
								{auditLog.user?.email || '--'}
							</Text>
						</Tooltip>
					)
				},
				{
					key: 'ip_address',
					value: (
						<Tooltip label={auditLog.ip || '--'}>
							<Text
								size="16px"
								c="success"
								style={{
									whiteSpace: 'nowrap',
									overflow: 'hidden',
									textOverflow: 'ellipsis'
								}}
							>
								{auditLog.ip || '--'}
							</Text>
						</Tooltip>
					)
				},
				{
					key: 'action_type',
					value: (
						<Tooltip label={t(auditLog.operation)}>
							<Text
								size="16px"
								c="success"
								style={{
									whiteSpace: 'nowrap',
									overflow: 'hidden',
									textOverflow: 'ellipsis'
								}}
							>
								{t(auditLog.operation)}
							</Text>
						</Tooltip>
					)
				},
				{
					key: 'module',
					value: (
						<Tooltip label={moduleName}>
							<Text
								size="16px"
								c="success"
								style={{
									whiteSpace: 'nowrap',
									overflow: 'hidden',
									textOverflow: 'ellipsis'
								}}
							>
								{moduleName}
							</Text>
						</Tooltip>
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

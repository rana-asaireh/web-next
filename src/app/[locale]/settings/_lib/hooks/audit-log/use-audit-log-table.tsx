import React from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {Text, Tooltip} from '@mantine/core';
import {IconEye} from '@tabler/icons-react';
import {IAuditLog, IUseAuditLogTable} from '../../models/audit-log.interface';
import {
	IKbTableHead,
	IKbTableBodyRow,
	KbCardActionButton
} from '@bloovo/web-core/ui';
import {formatDate, getMeridiemTime} from '@bloovo/web-core/utils';

export const useAuditLogTable = (data?: IAuditLog[]): IUseAuditLogTable => {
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
				// TODO: Implement view changes functionality
			};

			return {
				auditLog,
				formattedDate,
				moduleName,
				handleViewChanges
			};
		}) || [];

	// Transform the processed data into table rows with UI components
	const tableRows: IKbTableBodyRow = processedData.map(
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
	);

	return {
		tableHead,
		tableRows,
		t,
		locale
	};
};

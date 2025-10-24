'use client';

import {useCallback, useState} from 'react';
import {useDisclosure} from '@mantine/hooks';
import {downloadFile} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {AUDIT_LOG_LINKS} from '@settings/_lib/constants/api';
import {
	IAuditLog,
	IUseAuditLogChanges
} from '@settings/_lib/models/audit-log.interface';
import {AUDIT_ACTION_TYPE} from '@settings/_lib/utils/audit-log-schema';

export const useAuditLogChanges = (): IUseAuditLogChanges => {
	const [selectedAuditLog, setSelectedAuditLog] = useState<IAuditLog | null>(
		null
	);
	const [opened, {open, close}] = useDisclosure(false);

	const openModal = useCallback((auditLog: IAuditLog) => {
		setSelectedAuditLog(auditLog);
		open();
	}, []);

	const closeModal = useCallback(() => {
		setSelectedAuditLog(null);
		close();
	}, []);

	const handleExportFile = async (auditLog: IAuditLog) => {
		if (auditLog.report_file) {
			const fileUrl = `${process.env.NEXT_PUBLIC_API_SERVER}/files?fileKey=${auditLog.report_file}`;
			if (fileUrl) {
				await downloadFile({
					fileUrl,
					fileName: auditLog.report_name || 'audit-report'
				});
			}
		}
	};

	const handleViewChanges = useCallback((auditLog: IAuditLog) => {
		if (auditLog.operation === AUDIT_ACTION_TYPE.EXPORT) {
			// Handle export file download directly
			handleExportFile(auditLog);
		} else {
			// Open modal for other operations
			openModal(auditLog);
		}
	}, []);

	// Fetch audit log with changes when modal opens (except for EXPORT operations)
	const shouldFetch =
		opened &&
		selectedAuditLog &&
		selectedAuditLog.operation !== AUDIT_ACTION_TYPE.EXPORT;
	const url = shouldFetch
		? `${AUDIT_LOG_LINKS.GET_AUDIT_LOG_BY_ID(selectedAuditLog._id)}`
		: '';

	const {data: auditLogWithChanges, isLoading} = useKbFetch<IAuditLog>({
		url,
		shouldHitApi: shouldFetch || false
	});

	// For EXPORT operations, use the original audit log data
	const finalAuditLog =
		selectedAuditLog?.operation === AUDIT_ACTION_TYPE.EXPORT
			? selectedAuditLog
			: auditLogWithChanges;

	return {
		selectedAuditLog,
		isModalOpen: opened,
		isLoading,
		openModal,
		closeModal,
		auditLogWithChanges: finalAuditLog || null,
		handleViewChanges
	};
};

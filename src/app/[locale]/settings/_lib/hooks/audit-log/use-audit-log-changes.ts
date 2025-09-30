'use client';

import {useState, useCallback} from 'react';
import {IAuditLog} from '../../models/audit-log.interface';
import {AUDIT_LOG_LINKS} from '../../constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {AUDIT_ACTION_TYPE} from '@settings/_lib/utils/audit-log-schema';
import {getStreamableFileUrl, downloadFile} from '@bloovo/web-core/utils';

interface IUseAuditLogChanges {
	selectedAuditLog: IAuditLog | null;
	isModalOpen: boolean;
	isLoading: boolean;
	openModal: (auditLog: IAuditLog) => void;
	closeModal: () => void;
	auditLogWithChanges: IAuditLog | null;
	handleViewChanges: (auditLog: IAuditLog) => void;
}

export const useAuditLogChanges = (): IUseAuditLogChanges => {
	const [selectedAuditLog, setSelectedAuditLog] = useState<IAuditLog | null>(
		null
	);
	const [isModalOpen, setIsModalOpen] = useState(false);

	const openModal = useCallback((auditLog: IAuditLog) => {
		setSelectedAuditLog(auditLog);
		setIsModalOpen(true);
	}, []);

	const closeModal = useCallback(() => {
		setSelectedAuditLog(null);
		setIsModalOpen(false);
	}, []);

	const handleExportFile = async (auditLog: IAuditLog) => {
		if (auditLog.report_file) {
			const fileUrl = getStreamableFileUrl({id: auditLog.report_file});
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
		isModalOpen &&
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
		isModalOpen,
		isLoading,
		openModal,
		closeModal,
		auditLogWithChanges: finalAuditLog || null,
		handleViewChanges
	};
};

import {useCallback, useState} from 'react';
import {useDisclosure} from '@mantine/hooks';
import {downloadFile, getStreamableFileUrl} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {AUDIT_LOG_API_LINKS} from '@settings/_lib/constants/api';
import {
	IAuditLog,
	IUseAuditLogModalChanges
} from '@settings/_lib/models/audit-log.interface';
import {AUDIT_ACTION_TYPE} from '@settings/_lib/utils/audit-log/audit-log-schema';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';

/**
 * Manages audit log change viewing behavior, including modal state and conditional
 * fetching of detailed changes. For EXPORT operations, triggers file download instead
 * of opening the modal.
 *
 * @returns IUseAuditLogModalChanges with modal controls, selected log, loading state, and view handler.
 */
export const useAuditLogModalChanges = (): IUseAuditLogModalChanges => {
	const [selectedAuditLog, setSelectedAuditLog] = useState<IAuditLog | null>(
		null
	);
	const [opened, {open, close}] = useDisclosure(false);

	/** Opens the changes modal and sets the selected log. */
	const openModal = useCallback((auditLog: IAuditLog) => {
		setSelectedAuditLog(auditLog);
		open();
	}, []);

	/** Closes the modal and clears the selected log. */
	const closeModal = useCallback(() => {
		setSelectedAuditLog(null);
		close();
	}, []);

	/**
	 * Downloads the exported report file when present for EXPORT operations.
	 *
	 * @param auditLog - The audit log containing file metadata.
	 */
	const handleExportFile = async (auditLog: IAuditLog) => {
		if (auditLog.report_file) {
			const fileUrl = getStreamableFileUrl({
				id: auditLog.report_file,
				fileApiConfig: FILE_API_CONFIG
			});
			if (fileUrl) {
				await downloadFile({
					fileUrl,
					fileName: auditLog.report_name || 'audit-report'
				});
			}
		}
	};

	/**
	 * If operation is EXPORT, download the file; otherwise open the modal and
	 * allow fetching detailed change data.
	 */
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
		? `${AUDIT_LOG_API_LINKS.GET_AUDIT_LOG_BY_ID(selectedAuditLog._id)}`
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
		setOpened: open,
		closeModal,
		auditLogWithChanges: finalAuditLog || null,
		handleViewChanges
	};
};

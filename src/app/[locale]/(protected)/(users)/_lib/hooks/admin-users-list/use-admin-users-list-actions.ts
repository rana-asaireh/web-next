import {useState} from 'react';
import {
	convertSearchParamsToQueryString,
	downloadFile,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {useSearchParams} from 'next/navigation';
import {kbFetch} from '@bloovo/web-core/utils';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IUseAdminUsersListActions} from '@users/_lib/models/admin-users-list.interface';
import {getStreamableFileUrlByNextServer} from '@core-adapter/_lib/utils/general';

/**
 * Provides action handlers and modal state management for the admin users list.
 *
 * This hook manages:
 * - Export users list to Excel with current filters
 * - Download users import template file
 * - Create/Edit user modal visibility
 * - Import users modal visibility
 * - Loading states for async operations
 *
 * @returns Action handlers, modal controls, and loading states for admin users list operations.
 */
export const useAdminUsersListActions = (): IUseAdminUsersListActions => {
	const searchParams = useSearchParams();
	const t = useTranslations('users_list');
	const searchParamsUrl: Record<string, string[]> = {};
	// define loading states for async file operations
	const [isDownloadTemplateLoading, setIsDownloadTemplateLoading] = useState(false);
	const [isExportUsersListToExcelLoading, setIsExportUsersListToExcelLoading] = useState(false);
	// define modal visibility controls for create/edit user and import modals
	const [isUserModalOpened, {open: openUserModal, close: closeUserModal}] = useDisclosure(false);
	const [isImportModalOpened, {open: openImportModal, close: closeImportModal}] = useDisclosure(false);

	// Parse URL search params into a grouped object (supports multiple values per key)
	if (searchParams) {
		for (const [key, value] of searchParams.entries()) {
			if (searchParamsUrl[key]) {
				searchParamsUrl[key].push(value);
			} else {
				searchParamsUrl[key] = [value];
			}
		}
	}

	// Default to 'active' status filter if not specified
	if (!searchParamsUrl.status || searchParamsUrl.status.length === 0) {
		searchParamsUrl.status = ['active'];
	}

	// Convert params object to URL query string for API calls
	const queryString = convertSearchParamsToQueryString({
		searchParams: searchParamsUrl
	});

	/**
	 * Exports the filtered users list to Excel.
	 * Replaces 'name' param with 'term' as expected by the export API.
	 */
	const handleExportUsersListToExcel = async () => {
		setIsExportUsersListToExcelLoading(true);
		// The export API expects 'term' instead of 'name' for search filtering
		const url = `${ADMIN_USERS_APIS.EXPORT_USERS_LIST_TO_EXCEL}?${queryString.replace(/name=/g, 'term=')}`;

		const {message} = await kbFetch<{message: string}>(url, {
			method: 'GET'
		});

		if (message) showSuccessToast({message: t('export_to_excel_success_message')});

		setIsExportUsersListToExcelLoading(false);
	};

	/**
	 * Downloads the users import template file.
	 * Fetches the file key from API, then triggers browser download.
	 */
	const handleDownloadTemplate = async () => {
		setIsDownloadTemplateLoading(true);
		const fileUrl = ADMIN_USERS_APIS.DOWNLOAD_USERS_TEMPLATE;
		try {
			const {file_key}: {file_key: string} = await kbFetch<{
				file_key: string;
			}>(fileUrl, {
				method: 'GET'
			});
			if (file_key) {
				const fileUrl = getStreamableFileUrlByNextServer({id: file_key});
				if (fileUrl) {
					await downloadFile({fileUrl, fileName: file_key});
				}
			}
		} catch (error) {
			const {message} = error as {message: string};
			showDangerToast({
				message
			});
		} finally {
			setIsDownloadTemplateLoading(false);
		}
	};

	return {
		handleExportUsersListToExcel,
		handleDownloadTemplate,
		openUserModal,
		closeUserModal,
		isUserModalOpened,
		openImportModal,
		closeImportModal,
		isImportModalOpened,
		isDownloadTemplateLoading,
		isExportUsersListToExcelLoading
	};
};

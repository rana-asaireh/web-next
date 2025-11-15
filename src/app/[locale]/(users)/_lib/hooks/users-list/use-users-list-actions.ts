import {useState} from 'react';
import {
	convertSearchParamsToQueryString,
	downloadFile,
	getStreamableFileUrl,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {useSearchParams} from 'next/navigation';
import {kbFetch} from '@bloovo/web-core/utils';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {USERS_SETTINGS_LINKS} from '../../constants/apis';
import {IUseUsersListActions} from '../../models/users-list.interface';

export const useUsersListActions = (): IUseUsersListActions => {
	const searchParams = useSearchParams();
	const t = useTranslations('users_list');
	const searchParamsUrl: Record<string, string[]> = {};
	const [isDownloadTemplateLoading, setIsDownloadTemplateLoading] =
		useState(false);
	const [
		isExportUsersListToExcelLoading,
		setIsExportUsersListToExcelLoading
	] = useState(false);

	const [isUserModalOpened, {open: openUserModal, close: closeUserModal}] =
		useDisclosure(false);
	const [
		isImportModalOpened,
		{open: openImportModal, close: closeImportModal}
	] = useDisclosure(false);

	if (searchParams) {
		for (const [key, value] of searchParams.entries()) {
			if (searchParamsUrl[key]) {
				searchParamsUrl[key].push(value);
			} else {
				searchParamsUrl[key] = [value];
			}
		}
	}

	// default status=active if not provided
	if (!searchParamsUrl.status || searchParamsUrl.status.length === 0) {
		searchParamsUrl.status = ['active'];
	}

	const queryString = convertSearchParamsToQueryString({
		searchParams: searchParamsUrl
	});

	const handleExportUsersListToExcel = async () => {
		setIsExportUsersListToExcelLoading(true);
		//TODO: Implement export to excel
		const url = `${USERS_SETTINGS_LINKS.EXPORT_USERS_LIST_TO_EXCEL}?${queryString.replace(/name=/g, 'term=')}`;

		const {message} = await kbFetch<{message: string}>(url, {
			method: 'GET'
		});

		if (message)
			showSuccessToast({message: t('export_to_excel_success_message')});

		setIsExportUsersListToExcelLoading(false);
	};

	const handleDownloadTemplate = async () => {
		setIsDownloadTemplateLoading(true);
		const fileUrl = '/admins/bulk-users-template';
		try {
			const {file_key}: {file_key: string} = await kbFetch<{
				file_key: string;
			}>(fileUrl, {
				method: 'GET'
			});
			if (file_key) {
				const fileUrl = getStreamableFileUrl({
					id: file_key,
					fileApiConfig: {getFileUrl: '/files?fileKey={id}'}
				});
				if (fileUrl) {
					await downloadFile({fileUrl});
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

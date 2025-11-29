import {useState} from 'react';
import {convertSearchParamsToQueryString, downloadFile, showDangerToast, showSuccessToast} from '@bloovo/web-core/utils';
import {useSearchParams} from 'next/navigation';
import {kbFetch} from '@bloovo/web-core/utils';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IUseAdminUsersListActions} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';
import {getStreamableFileUrlByNextServer} from '@/app/[locale]/(core-adapter)/_lib/utils/general';

export const useAdminUsersListActions = (): IUseAdminUsersListActions => {
	const searchParams = useSearchParams();
	const t = useTranslations('users_list');
	const searchParamsUrl: Record<string, string[]> = {};
	const [isDownloadTemplateLoading, setIsDownloadTemplateLoading] = useState(false);
	const [isExportUsersListToExcelLoading, setIsExportUsersListToExcelLoading] = useState(false);

	const [isUserModalOpened, {open: openUserModal, close: closeUserModal}] = useDisclosure(false);
	const [isImportModalOpened, {open: openImportModal, close: closeImportModal}] = useDisclosure(false);

	if (searchParams) {
		for (const [key, value] of searchParams.entries()) {
			if (searchParamsUrl[key]) {
				searchParamsUrl[key].push(value);
			} else {
				searchParamsUrl[key] = [value];
			}
		}
	}

	if (!searchParamsUrl.status || searchParamsUrl.status.length === 0) {
		searchParamsUrl.status = ['active'];
	}

	const queryString = convertSearchParamsToQueryString({
		searchParams: searchParamsUrl
	});

	const handleExportUsersListToExcel = async () => {
		setIsExportUsersListToExcelLoading(true);
		// the export api expects term instead of name which is used in the search params
		const url = `${ADMIN_USERS_APIS.EXPORT_USERS_LIST_TO_EXCEL}?${queryString.replace(/name=/g, 'term=')}`;

		const {message} = await kbFetch<{message: string}>(url, {
			method: 'GET'
		});

		if (message) showSuccessToast({message: t('export_to_excel_success_message')});

		setIsExportUsersListToExcelLoading(false);
	};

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

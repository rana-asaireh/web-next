import {USERS_SETTINGS_LINKS} from '@/app/[locale]/settings/_lib/constants/api';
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

interface IUseUsersListActionsOptions {
	onOpenImportModal?: () => void;
}

export const useUsersListActions = (
	options?: IUseUsersListActionsOptions
): {
	handleExportUsersListToExcel: () => void;
	handleDownloadTemplate: () => void;
	handleImportUsers: () => void;
} => {
	const searchParams = useSearchParams();
	const t = useTranslations('settings_users_list');
	const searchParamsUrl: Record<string, string[]> = {};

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
		//TODO: Implement export to excel
		const url = `${USERS_SETTINGS_LINKS.EXPORT_USERS_LIST_TO_EXCEL}?${queryString.replace(/name=/g, 'term=')}`;

		const {message} = await kbFetch<{message: string}>(url, {
			method: 'GET'
		});

		if (message)
			showSuccessToast({message: t('export_to_excel_success_message')});
	};

	const handleDownloadTemplate = async () => {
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
		}
	};

	const handleImportUsers = (): void => {
		options?.onOpenImportModal?.();
	};

	return {
		handleExportUsersListToExcel,
		handleDownloadTemplate,
		handleImportUsers
	};
};

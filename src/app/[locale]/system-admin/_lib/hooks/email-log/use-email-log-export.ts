import {useState} from 'react';
import {
	convertSearchParamsToQueryString,
	downloadBlob,
	getFileExtensionFromMimeType,
	kbFetch,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {useLocale, useTranslations} from 'next-intl';
import {useSearchParams} from 'next/navigation';
import {EMAIL_LOG_APIS} from '@system-admin/_lib/constants/apis';

export const useEmailLogExport = (): {
	isLoadingExport: boolean;
	exportToExcel: () => Promise<void>;
} => {
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const searchParams = useSearchParams();
	const locale = useLocale();
	const t = useTranslations('email_log');

	const exportToExcel = async (): Promise<void> => {
		setIsLoadingExport(true);
		try {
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

			searchParamsUrl.lang = [locale.toUpperCase()];
			const queryString = convertSearchParamsToQueryString({
				searchParams: searchParamsUrl
			});
			const blob = await kbFetch<Blob>(`${EMAIL_LOG_APIS.EXPORT_EMAIL_LOGS_EXCEL}?${queryString}`, {
				method: 'GET',
				credentials: 'include'
			});

			if (blob && blob.size > 0) {
				const baseName = `email_logs_${new Date().toISOString()}`;
				const ext = getFileExtensionFromMimeType(blob.type);
				const fileName = ext ? `${baseName}.${ext}` : `${baseName}.xlsx`;
				downloadBlob({blob, name: fileName});
				showSuccessToast({message: t('export_to_excel_success_message')});
			}
		} catch {
			showDangerToast({message: t('export_to_excel_failed_message')});
		} finally {
			setIsLoadingExport(false);
		}
	};

	return {
		isLoadingExport,
		exportToExcel
	};
};

export default useEmailLogExport;

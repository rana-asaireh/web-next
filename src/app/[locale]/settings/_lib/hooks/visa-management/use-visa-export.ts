import {useState} from 'react';
import {VISA_MANAGEMENT_LINKS} from '@settings/_lib/constants/api';
import {getStreamableFileUrl, kbFetch} from '@bloovo/web-core/utils';
import {downloadFile} from '@bloovo/web-core/utils';
import {IExportResponse} from '@settings/_lib/models/visa-management.interface';
import {FILE_API_CONFIG} from '@/app/[locale]/(core-adapter)/_lib/constant/inputs';
import {useSearchParams} from 'next/navigation';

export const useVisaExport = (): {
	isLoadingExport: boolean;
	exportToExcel: () => Promise<void>;
} => {
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const searchParams = useSearchParams();
	const searchQuery = searchParams.get('visa_number') || '';
	const searchFilter = searchParams.get('filter') || 'active';

	const exportToExcel = async (): Promise<void> => {
		setIsLoadingExport(true);
		try {
			const params = new URLSearchParams({
				limit: '1000',
				visa_number: searchQuery,
				status: searchFilter
			});

			const exportUrl = `${VISA_MANAGEMENT_LINKS.EXPORT_VISA}?${params.toString()}`;

			const {fileKey} = await kbFetch<IExportResponse>(exportUrl);
			if (fileKey) {
				const fileName = fileKey.split('_').splice(-1).join('_');
				const fileUrl = getStreamableFileUrl({
					id: fileKey,
					fileApiConfig: FILE_API_CONFIG
				});
				if (fileUrl) {
					await downloadFile({
						fileUrl: fileUrl as string,
						fileName
					});
				}
			}
		} finally {
			setIsLoadingExport(false);
		}
	};

	return {
		isLoadingExport,
		exportToExcel
	};
};

export default useVisaExport;

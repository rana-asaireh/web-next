import {useState} from 'react';
import {useLocale} from 'next-intl';
import {VISA_MANAGEMENT_LINKS} from '@settings/_lib/constants/api';
import {kbFetch} from '@bloovo/web-core/utils';
import {downloadFile} from '@bloovo/web-core/utils';
import {
	IUseVisaExportOptions,
	IExportResponse
} from '@settings/_lib/models/visa-management.interface';

export const useVisaExport = ({
	searchQuery = '',
	searchFilter = 'active'
}: IUseVisaExportOptions = {}): {
	isLoadingExport: boolean;
	exportToExcel: () => Promise<void>;
} => {
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const locale = useLocale();

	const exportToExcel = async (): Promise<void> => {
		setIsLoadingExport(true);
		try {
			const params = new URLSearchParams({
				limit: '1000',
				visa_number: searchQuery,
				status: searchFilter,
				lang: locale.toUpperCase()
			});

			const exportUrl = `${VISA_MANAGEMENT_LINKS.EXPORT_TO_EXCEL}?${params.toString()}`;

			const data = await kbFetch<IExportResponse>(exportUrl);
			if (data?.fileKey) {
				const fileName = data.fileKey.split('_').splice(-1).join('_');

				const downloadUrl = `${process.env.NEXT_PUBLIC_API_SERVER}/files?fileKey=${encodeURIComponent(data.fileKey)}`;
				await downloadFile({fileUrl: downloadUrl, fileName: fileName});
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

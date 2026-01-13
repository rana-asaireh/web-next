import {downloadBlob, kbFetch} from '@bloovo/web-core/utils';
import {SALARY_SCALE_API_LINKS} from '@settings/_lib/constants/api';
import {useState} from 'react';
import {FieldValues} from 'react-hook-form';

export const useSalaryScaleDownloadImport = (): {
	downloadTemplate: () => Promise<void>;
	startDownload: boolean;
	importHandler: (data: FieldValues) => Promise<void>;
	data: FieldValues;
} => {
	const [startDownload, setStartDownload] = useState(false);
	const [data, setData] = useState<FieldValues>({});

	const downloadTemplate = async () => {
		setStartDownload(true);
		try {
			const {file_key} = (await kbFetch(SALARY_SCALE_API_LINKS.BULK_SALARY_SCALE_TEMPLATE, {
				method: 'GET'
			})) as {file_key: string};

			const fileBlob = await kbFetch<Blob>(
				SALARY_SCALE_API_LINKS.BULK_SALARY_SCALE_TEMPLATE_FILE.replace('[file_name]', file_key || ''),
				{
					method: 'GET'
				}
			);
			downloadBlob({blob: fileBlob, name: 'documents'});
		} finally {
			setStartDownload(false);
		}
	};
	const importHandler = async (data: FieldValues) => {
		// Implement import logic here
		setData(data);
	};

	return {
		downloadTemplate,
		startDownload,
		importHandler,
		data
	};
};

import {downloadBlob, kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {SALARY_SCALE_API_LINKS} from '@settings/_lib/constants/api';
import {useState} from 'react';
import {FieldValues} from 'react-hook-form';
import {getArrayBufferFromInput, getExcelCellTextValue} from '@core-adapter/_lib/utils/excel';
import {useError} from '@bloovo/web-core/hooks';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useDirection} from '@mantine/core';

const HEADER_MAPPING: Record<string, {key: string; isTranslation?: boolean}> = {
	'Salary Scale Level': {key: 'Salary Scale Level'},
	'unit name (english)': {key: 'en', isTranslation: true},
	'unit name (arabic)': {key: 'ar', isTranslation: true},
	'parent unit': {key: 'parent'},
	'approvers / optional': {key: 'approvers'}
};

const HEADER_ARABIC_MAPPING: Record<string, {key: string; isTranslation?: boolean}> = {
	'سلم الرواتب': {key: 'سلم الرواتب'},
	'اسم الوحدة (إنجليزي)': {key: 'en', isTranslation: true},
	'اسم الوحدة (عربي)': {key: 'ar', isTranslation: true},
	'اصل الوحدة': {key: 'parent'},
	'الموافقون / اختياري': {key: 'approvers'}
};

export const useSalaryScaleDownloadImport = (): {
	downloadTemplate: () => Promise<void>;
	startDownload: boolean;
	importHandler: (data: FieldValues) => Promise<void>;
	error: Error | null;
	startImport: boolean;
	resetErrors: () => void;
} => {
	const {setErrors, resetErrors, error} = useError();
	const {dir} = useDirection();
	const isRTL = dir === 'rtl';
	const t = useTranslations('salary_scale_structure');

	const [startDownload, setStartDownload] = useState(false);
	const [startImport, setStartImport] = useState(false);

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

	const extractHeaders = (values: unknown[]): string[] => {
		return values.slice(2).map((cell) => getExcelCellTextValue({cell})?.toLowerCase?.() || '');
	};

	const buildRowData = (values: unknown[], headers: string[]): Record<string, unknown> => {
		const translations: Record<string, string> = {};
		const otherFields: Record<string, string> = {};

		headers.forEach((header, index) => {
			if (!header) return;
			const cellValue = getExcelCellTextValue({cell: values[index + 2]}) || '';
			const mapping = isRTL ? HEADER_ARABIC_MAPPING[header] : HEADER_MAPPING[header];
			if (!mapping) {
				setErrors(
					new Error('Invalid file. Please upload a file that matches the required format and try again')
				);

				return;
			}
			if (mapping?.isTranslation) {
				translations[mapping.key] = cellValue;
			} else {
				otherFields[mapping.key] = cellValue;
			}
		});

		return {
			name: getExcelCellTextValue({cell: values[2]}) || '',
			translations,
			...otherFields
		};
	};

	const getDataFromExcelFile = async ({file}: {file: File}) => {
		const ExcelJS = await import('exceljs');
		const workbook = new ExcelJS.Workbook();
		const buffer = await getArrayBufferFromInput({input: file});
		await workbook.xlsx.load(buffer);
		const sheet = workbook.worksheets[0];

		const result: Record<string, Array<Record<string, unknown>>> = {};
		let headers: string[] = [];

		sheet.eachRow((row: unknown, index: number) => {
			const values = ((row as import('exceljs').Row).values || []) as unknown[];

			if (index === 1) {
				headers = extractHeaders(values);

				return;
			}

			const level = getExcelCellTextValue({cell: values[1]});
			const nameEn = getExcelCellTextValue({cell: values[2]});

			if (!level || !nameEn) return;

			if (!result[level]) {
				result[level] = [];
			}

			result[level].push(buildRowData(values, headers));
		});

		return result;
	};

	const importHandler = async (data: FieldValues) => {
		try {
			resetErrors();
			setStartImport(true);
			const file = data?.salaryScaleStructure as File;
			const result = await getDataFromExcelFile({file});
			await kbFetch(SALARY_SCALE_API_LINKS.IMPORT_BULK_SALARY_SCALE_TEMPLATE_FILE, {
				method: 'POST',
				payload: result
			});
			await revalidateByBaseApiKeys({keysToRevalidate: [SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_LEVELS]});

			showSuccessToast({
				message: t('import_successful')
			});
		} catch (error) {
			setErrors(error as Error);
		} finally {
			setStartImport(false);
		}
	};

	return {
		downloadTemplate,
		startDownload,
		importHandler,
		error,
		startImport,
		resetErrors
	};
};

import {downloadBlob, kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {SALARY_SCALE_API_LINKS} from '@settings/_lib/constants/api';
import {useState} from 'react';
import {getArrayBufferFromInput, getExcelCellTextValue} from '@core-adapter/_lib/utils/excel';
import {useError} from '@bloovo/web-core/hooks';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {buildRowData, extractHeaders} from '@settings/_lib/utils/offer-settings/salary-scale-structure';
import {HEADER_ARABIC_MAPPING, HEADER_MAPPING} from '@settings/_lib/constants/offer-settings.constant';
import {ISalaryScaleDownloadImportReturn} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {useDisclosure} from '@mantine/hooks';
import {GET_FILE_URL} from '@files/_lib/constants/apis';

export const useSalaryScaleDownloadImport = (): ISalaryScaleDownloadImportReturn => {
	const {setErrors, error, resetErrors} = useError();
	const [isModalOpened, {open: openModal, close: closeImportModal}] = useDisclosure(false);
	const t = useTranslations('salary_scale_structure');
	const [startDownload, setStartDownload] = useState(false);
	const [isStartImport, setIsStartImport] = useState(false);

	const downloadSalaryScaleTemplate = async () => {
		setStartDownload(true);
		resetErrors();

		try {
			const {file_key} = (await kbFetch(SALARY_SCALE_API_LINKS.BULK_SALARY_SCALE_TEMPLATE)) as {file_key: string};
			const fileBlob = await kbFetch<Blob>(GET_FILE_URL({file_key}));
			downloadBlob({blob: fileBlob, name: 'Salary_Scale_Structure_Template'});
		} catch (error) {
			setErrors(error as Error);
		} finally {
			setStartDownload(false);
		}
	};

	const getDataFromExcelFile = async ({file}: {file: File}) => {
		const ExcelJS = await import('exceljs');
		const workbook = new ExcelJS.Workbook();
		const buffer = await getArrayBufferFromInput({input: file});
		await workbook.xlsx.load(buffer);
		const sheet = workbook.worksheets[0];

		const result: Record<string, Array<Record<string, string | Record<string, string>>>> = {};
		let headers: string[] = [];

		sheet.eachRow((row: import('exceljs').Row, rowIndex: number) => {
			const rowCellsValues = (row.values || []) as import('exceljs').CellValue[];
			const isHeaderRow = rowIndex === 1;
			if (isHeaderRow) {
				headers = extractHeaders(rowCellsValues);

				return;
			}
			const level = getExcelCellTextValue({cell: rowCellsValues[1]});

			if (!level) return;

			if (!result[level]) {
				result[level] = [];
			}
			const mapping = headers[0] === 'unit name (english)' ? HEADER_MAPPING : HEADER_ARABIC_MAPPING;
			const hasMatch = headers.some((key) => mapping[key] !== undefined);

			if (!hasMatch) {
				setErrors(t('invalid_file') as unknown as Error);

				return;
			}

			result[level].push(buildRowData(rowCellsValues, headers));
		});

		return result;
	};
	const importHandler = async (data: {salaryScaleStructure: File}) => {
		try {
			resetErrors();
			setIsStartImport(true);
			const file = data?.salaryScaleStructure;
			const payload = await getDataFromExcelFile({file});
			await kbFetch(SALARY_SCALE_API_LINKS.IMPORT_BULK_SALARY_SCALE_TEMPLATE_FILE, {
				method: 'POST',
				payload
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_LEVELS,
					SALARY_SCALE_API_LINKS.GET_SALARY_SCALE_UNITS
				],
				revalidate: true
			});

			showSuccessToast({
				message: t('import_successful')
			});
			closeImportModal();
		} catch (error) {
			// Example: handle error structure if it matches expected shape
			let errMsg = '';
			if (
				typeof error === 'object' &&
				error !== null &&
				'errors' in error &&
				Array.isArray((error as {errors?: {error?: {message?: string}}[]}).errors) &&
				(error as {errors: {error: {message: string}}[]}).errors[0]?.error?.message
			) {
				errMsg = (error as {errors: {error: {message: string}}[]}).errors[0].error.message;
			}

			setErrors(new Error(errMsg));
		} finally {
			setIsStartImport(false);
		}
	};

	return {
		downloadSalaryScaleTemplate,
		startDownload,
		importHandler,
		error,
		isStartImport,
		openModal,
		isModalOpened,
		closeModal: () => {
			closeImportModal();
			resetErrors();
		},
		resetErrors
	};
};

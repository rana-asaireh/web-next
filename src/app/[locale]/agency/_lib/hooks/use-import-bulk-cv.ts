import {useEffect, useState} from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getBulkCvUploadSchema} from '@agency/_lib/utils/agency-shared-jobs.schema';
import {Errors} from '@bloovo/web-core/models';
import {getArrayBufferFromInput} from '@core-adapter/_lib/utils/excel';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {useLocale, useTranslations} from 'next-intl';
import {useFileUpload} from '@bloovo/web-core/inputs';
import {useDisclosure} from '@mantine/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {LANGUAGES} from '@bloovo/web-core/constants';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useError} from '@bloovo/web-core/hooks';
import {IBulkCvData, IBulkCVObject, IUseImportBulkCvReturn} from '@agency/_lib/models/agency-shared-jobs.interface';
import {parseRow} from '@agency/_lib/utils/agency-shared-jobs';
import {BULK_CANDIDATE_UPLOAD_SHEET_NAME, BULK_UPLOAD_SHEET_NAME} from '@agency/_lib/constants/constant';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

/**
 * Hook to manage bulk CV import functionality
 */
export const useImportBulkCv = ({
	jobPostId,
	agencyId
}: {
	jobPostId?: string;
	agencyId: string;
}): IUseImportBulkCvReturn => {
	const t = useTranslations('agency');
	const locale = useLocale();
	const {settings: websiteSettings} = useWebsiteSettings();
	const inputSchema = getBulkCvUploadSchema({t});
	const {error, setErrors, resetErrors} = useError();
	const {onFileUploadStart, onFileUploadEnd} = useFileUpload();
	const [isValidating, setIsValidating] = useState(false);
	const [isImportModalOpened, {open: openImportModal, close: closeImportModal}] = useDisclosure(false);
	const isAgencyCandidateProtectedWorkFlow = websiteSettings?.apply_new_agency_work_flow ?? false;
	const isArabic = locale === LANGUAGES.ar.abbreviation;
	const methods = useZodForm<IBulkCvData>({
		inputSchema: [inputSchema]
	});

	useEffect(() => {
		return () => {
			methods.reset({});
			resetErrors();
		};
	}, [isImportModalOpened]);
	/**
	 * Validate bulk CVs with the API
	 */
	const validateBulkCvs = async (rows: IBulkCVObject[]): Promise<void> => {
		const apiUrl = isAgencyCandidateProtectedWorkFlow
			? AGENCY_APIS.VALIDATE_BULK_CANDIDATE
			: AGENCY_APIS.VALIDATE_BULK_CVS;
		resetErrors();
		try {
			await kbFetch(apiUrl, {
				method: 'PATCH',
				payload: rows
			});
			await revalidateByBaseApiKeys({keysToRevalidate: [AGENCY_APIS.GET_SHEARED_JOBS({agencyId})]});
		} catch (error) {
			setErrors(error as Error);
		}
	};

	/**
	 * Handle file upload and validation
	 */
	const onFileUpload = async (values: {import_file: File}): Promise<void> => {
		try {
			resetErrors();
			setIsValidating(true);
			const {import_file} = values || {};

			if (!import_file) {
				setErrors(new Error(t('please_select_a_file')));

				return;
			}

			const ExcelJS = await import('exceljs');
			const buffer = await getArrayBufferFromInput({input: import_file});
			const workbook = new ExcelJS.Workbook();
			await workbook.xlsx.load(buffer);

			const sheetName = isAgencyCandidateProtectedWorkFlow
				? BULK_CANDIDATE_UPLOAD_SHEET_NAME
				: BULK_UPLOAD_SHEET_NAME;

			const sheet = workbook.getWorksheet(sheetName) || workbook.worksheets[0];

			if (!sheet) {
				setErrors(new Error(t('wrong_cv_template')));

				return;
			}

			const rows: IBulkCVObject[] = [];
			const firstRow = sheet.getRow(1);

			sheet.eachRow((row: {getCell: (index: number) => {text?: string; value?: unknown}}, index: number) => {
				if (index > 1) {
					rows.push(
						parseRow({firstRow, row, jobPostId, locale, isArabic, isAgencyCandidateProtectedWorkFlow})
					);
				}
			});

			if (rows.length === 0) {
				setErrors(new Error(t('no_data_found_in_file')));

				return;
			}

			await validateBulkCvs(rows);
			showSuccessToast({message: t('bulk_cv_inprogress')});
			closeImportModal();
		} catch (err) {
			setErrors(err as Errors);
		} finally {
			setIsValidating(false);
		}
	};

	return {
		methods,
		inputSchema,
		onFileUploadStart,
		onFileUploadEnd,
		onFileUpload,
		error,
		isImportModalOpened,
		openImportModal,
		closeImportModal,
		isValidating
	};
};

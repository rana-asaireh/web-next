import {Dispatch, SetStateAction, useState} from 'react';
import {useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {getImportOrgStructureSchema} from '@settings/_lib/utils/org-structure/org-structure-schema';
import {
	IOrgImportUnit,
	IOrgStructureBulkImportFormData,
	IOrgStructureBulkImportPayload,
	IUseOrgStructureImport
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {useError} from '@bloovo/web-core/hooks';
import {FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';
import {getArrayBufferFromInput} from '@core-adapter/_lib/utils/excel';
import {extractHeaders, extractUnitData, validateHeaders} from '@settings/_lib/utils/org-structure/org-structure';

export const useOrganizationSettingsImport = ({
	setOpened
}: {
	setOpened: Dispatch<SetStateAction<boolean>>;
}): IUseOrgStructureImport => {
	const t = useTranslations('org_structure_settings');
	const [isSubmitting, setIsSubmitting] = useState(false);
	const {setErrors, resetErrors, error} = useError();

	const methods = useZodForm<IOrgStructureBulkImportFormData>({
		inputSchema: getImportOrgStructureSchema({t}),
		defaultValues: {
			org_name: {
				name: '',
				name_ar: ''
			},
			file: undefined
		}
	});

	const parseExcelFile = async ({file}: {file: File | Blob}): Promise<(string | number)[][]> => {
		const ExcelJS = await import('exceljs');
		const workbook = new ExcelJS.Workbook();
		const buffer = await getArrayBufferFromInput({input: file as File});
		await workbook.xlsx.load(buffer);
		const worksheet = workbook.worksheets[0];

		const jsonData: (string | number)[][] = [];
		worksheet.eachRow((row: import('exceljs').Row) => {
			const rowValues = (row.values as (string | number)[]) || [];
			// ExcelJS values are 1-based (index 0 is empty/undefined).
			// We slice(1) to get a 0-based array of actual cell values.
			jsonData.push(rowValues.slice(1));
		});

		return jsonData;
	};

	const transformExcelData = ({
		data,
		formValues
	}: {
		data: (string | number)[][];
		formValues: IOrgStructureBulkImportFormData;
	}): IOrgStructureBulkImportPayload | null => {
		if (!data || !data.length) {
			setErrors(new Error(t('imported_file_is_empty')));

			return null;
		}

		const headers = data[0] as (string | number)[];

		// Validate that paired columns have matching base names
		const headerValidation = validateHeaders({headers});
		if (!headerValidation.isValid) {
			const errorMessage =
				headerValidation.expectedName && headerValidation.actualName
					? t('header_mismatch_error', {
							expected: headerValidation.expectedName,
							actual: headerValidation.actualName
						})
					: t('invalid_header_format');
			setErrors(new Error(errorMessage));

			return null;
		}

		const levels = extractHeaders({headers});
		const rows: (string[] | IOrgImportUnit[])[] = [levels];

		for (let sheetRow = 1; sheetRow < data.length; sheetRow++) {
			const row = data[sheetRow] as (string | number | undefined)[];
			if (!row || row.length === 0) continue;

			const rowItems: IOrgImportUnit[] = [];
			let lastIndexWithData = -1;

			for (let rowCell = 0; rowCell < levels.length; rowCell++) {
				const unitData = extractUnitData({row, index: rowCell});
				if (unitData) {
					lastIndexWithData = rowCell;
				}
			}

			// If any data was found, fill rowItems up to lastIndexWithData
			if (lastIndexWithData !== -1) {
				for (let rowCell = 0; rowCell <= lastIndexWithData; rowCell++) {
					const unitData = extractUnitData({row, index: rowCell});
					if (unitData) {
						rowItems.push(unitData);
					} else {
						// Fill intermediate empty levels with empty strings
						rowItems.push({
							name: '',
							translation: {
								EN: '',
								AR: ''
							}
						});
					}
				}
				rows.push(rowItems);
			}
		}

		return {
			org_name: {
				name: formValues.org_name.name,
				translation: {
					EN: formValues.org_name.name,
					AR: formValues.org_name.name_ar
				}
			},
			rows
		};
	};

	const onSubmit = async (values: IOrgStructureBulkImportFormData): Promise<void> => {
		setIsSubmitting(true);
		resetErrors();

		try {
			let file: File | Blob;

			const fileUrl = (FILE_API_CONFIG_PUBLIC_BUCKET.getFileUrl as string).replace('{id}', values.file);
			file = await kbFetch<Blob>(fileUrl);

			const excelData = await parseExcelFile({file});
			const payload = transformExcelData({data: excelData, formValues: values});

			if (payload) {
				await kbFetch(ORG_STRUCTURE_API_LINKS.BULK_ORG_STRUCTURE_IMPORT, {
					method: 'POST',
					payload
				});

				showSuccessToast({
					message: t('bulk_import_success_message')
				});

				await revalidateByBaseApiKeys({
					keysToRevalidate: [ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE],
					revalidate: true
				});

				setOpened(false);
				methods.reset();
			}
		} catch (error) {
			setErrors(error as Error);
		} finally {
			setIsSubmitting(false);
		}
	};

	return {
		isSubmitting,
		methods,
		error,
		resetErrors,
		onSubmit
	};
};

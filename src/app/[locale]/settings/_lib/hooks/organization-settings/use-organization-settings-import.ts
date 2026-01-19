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

export const useOrganizationSettingsImport = ({
	setOpened
}: {
	setOpened: Dispatch<SetStateAction<boolean>>;
}): IUseOrgStructureImport => {
	const t = useTranslations('org_structure_settings');
	const DATA_START_COL_INDEX = 2;
	const [isSubmitting, setIsSubmitting] = useState(false);
	const {setErrors, resetErrors, error} = useError();

	const methods = useZodForm<IOrgStructureBulkImportFormData>({
		inputSchema: getImportOrgStructureSchema({t}),
		defaultValues: {
			org_name: {
				name: '',
				name_ar: ''
			},
			file: undefined as unknown as File
		}
	});

	const parseExcelFile = async ({file}: {file: File | Blob}): Promise<unknown[][]> => {
		// @ts-ignore
		const ExcelJS = await import('exceljs');
		const workbook = new ExcelJS.Workbook();
		const buffer = await getArrayBufferFromInput({input: file as File});
		await workbook.xlsx.load(buffer);
		const worksheet = workbook.worksheets[0];

		const jsonData: unknown[][] = [];
		worksheet.eachRow((row: import('exceljs').Row, _rowIndex: number) => {
			const rowValues = (row.values as unknown[]) || [];
			// ExcelJS values are 1-based (index 0 is empty/undefined).
			// We slice(1) to get a 0-based array of actual cell values.
			jsonData.push(rowValues.slice(1));
		});

		return jsonData;
	};

	/**
	 * Extracts organization structure levels from a list of headers.
	 *
	 * It assumes that each level occupies two columns (typically EN/AR pairs) in the header array.
	 * It iterates through the headers with a step of 2, cleaning the header name by removing
	 * common language suffixes (e.g., "_en", " en", "(EN)", "(AR)") to derive a normalized level name.
	 *
	 * @param headers - An array of header strings from the imported data.
	 * @returns An array of cleaned level names extracted from the headers.
	 */
	const extractHeaders = ({headers}: {headers: string[]}): string[] => {
		const levels: string[] = [];
		// Each level has 2 columns (EN/AR) according to user requirement
		for (let i = 0; i < headers.length; i += 2) {
			if (headers[i]) {
				// Extract clean level name (removing common EN/AR suffixes if present)
				const levelName = headers[i]
					.toString()
					.replace(/(_en| en| en|إنجليزي)$/i, '')
					.replace(/\(\s*(EN|AR)\s*\)/i, '')
					.trim();
				levels.push(levelName);
			}
		}

		return levels;
	};

	/**
	 * Extracts organization unit data from a specific position in a row array.
	 *
	 * This helper function processes a row of data, looking for name pairs (English and Arabic)
	 * based on the provided index. It assumes a structure where English and Arabic names are
	 * adjacent in the row (e.g., index 0 corresponds to columns 0 and 1, index 1 to columns 2 and 3).
	 *
	 * @param row - An array of strings, numbers, or undefined values representing a row of data (e.g., from a CSV or spreadsheet).
	 * @param index - The zero-based logical index of the unit to extract (internal index, not column index).
	 * @returns An `IOrgImportUnit` object containing the name and translations if found, otherwise `null`.
	 */
	const extractUnitData = ({
		row,
		index
	}: {
		row: (string | number | undefined)[];
		index: number;
	}): IOrgImportUnit | null => {
		const en = row[index * DATA_START_COL_INDEX];
		const ar = row[index * DATA_START_COL_INDEX + 1];

		if (en || ar) {
			return {
				name: (en || ar || '').toString(),
				translation: {
					EN: (en || '').toString(),
					AR: (ar || '').toString()
				}
			};
		}

		return null;
	};

	const transformExcelData = ({
		data,
		formValues
	}: {
		data: unknown[][];
		formValues: IOrgStructureBulkImportFormData;
	}): IOrgStructureBulkImportPayload | null => {
		if (!data || !data.length) return null;

		const headers = data[0] as string[];
		const levels = extractHeaders({headers});

		const rows: (string[] | IOrgImportUnit[])[] = [levels];

		for (let i = 1; i < data.length; i++) {
			const row = data[i] as (string | number | undefined)[];
			if (!row || row.length === 0) continue;

			const rowItems: IOrgImportUnit[] = [];
			let rowHasData = false;

			for (let j = 0; j < levels.length; j++) {
				const unitData = extractUnitData({row, index: j});

				if (unitData) {
					rowHasData = true;
					rowItems.push(unitData);
				} else {
					// stop processing levels for this row when we hit an empty level
					break;
				}
			}

			if (rowHasData) {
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

			if (typeof values.file === 'string') {
				const fileUrl = (FILE_API_CONFIG_PUBLIC_BUCKET.getFileUrl as string).replace('{id}', values.file);
				file = await kbFetch<Blob>(fileUrl);
			} else {
				file = values.file;
			}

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
				resetErrors();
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
		onSubmit
	};
};

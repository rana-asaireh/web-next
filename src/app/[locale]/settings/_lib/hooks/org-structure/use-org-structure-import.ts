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
import * as XLSX from 'xlsx';
import {FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';

export const useOrgStructureImport = ({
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
			file: undefined as unknown as File
		}
	});

	const parseExcelFile = ({file}: {file: File | Blob}): Promise<unknown[][]> => {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onload = (e) => {
				try {
					const data = new Uint8Array(e.target?.result as ArrayBuffer);
					const workbook = XLSX.read(data, {type: 'array'});
					const firstSheetName = workbook.SheetNames[0];
					const worksheet = workbook.Sheets[firstSheetName];
					const jsonData = XLSX.utils.sheet_to_json(worksheet, {header: 1}) as unknown[][];
					resolve(jsonData);
				} catch (error) {
					setErrors(error as Error);
					reject(error);
				}
			};
			reader.onerror = (error) => reject(error);
			reader.readAsArrayBuffer(file);
		});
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

		const rows: (string[] | IOrgImportUnit[])[] = [levels];

		for (let i = 1; i < data.length; i++) {
			const row = data[i] as (string | number | undefined)[];
			if (!row || row.length === 0) continue;

			const rowItems: IOrgImportUnit[] = [];
			let rowHasData = false;

			for (let j = 0; j < levels.length; j++) {
				const en = row[j * 2];
				const ar = row[j * 2 + 1];

				if (en || ar) {
					rowHasData = true;
					rowItems.push({
						name: (en || ar || '').toString(),
						translation: {
							EN: (en || '').toString(),
							AR: (ar || '').toString()
						}
					});
				} else {
					// Logic: stop processing levels for this row when we hit an empty level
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

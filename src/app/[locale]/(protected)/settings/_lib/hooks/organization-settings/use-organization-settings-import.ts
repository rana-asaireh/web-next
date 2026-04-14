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
	IUseOrgStructureImport
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {useError} from '@bloovo/web-core/hooks';
import {FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';
import {getArrayBufferFromInput} from '@core-adapter/_lib/utils/excel';
import {parseExcelFile, transformExcelDataToPayload} from '@settings/_lib/utils/org-structure/org-structure';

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

	const fetchFileFromUrl = async ({fileId}: {fileId: string}): Promise<Blob> => {
		const fileUrl = (FILE_API_CONFIG_PUBLIC_BUCKET.getFileUrl as string).replace('{id}', fileId);

		return kbFetch<Blob>(fileUrl);
	};

	const submitOrgStructureImport = async ({
		payload
	}: {
		payload: {
			org_name: {
				name: string;
				translation: {EN: string; AR: string};
			};
			rows: (string[] | IOrgImportUnit[])[];
		};
	}): Promise<void> => {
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
	};

	const onSubmit = async (values: IOrgStructureBulkImportFormData): Promise<void> => {
		setIsSubmitting(true);
		resetErrors();

		try {
			const file = await fetchFileFromUrl({fileId: values.file});
			const excelData = await parseExcelFile({file, getArrayBufferFromInput});

			const transformResult = transformExcelDataToPayload({
				data: excelData,
				orgName: values.org_name.name,
				orgNameAr: values.org_name.name_ar
			});

			if (!transformResult.isValid) {
				const errorMessage = transformResult.errorParams
					? t(transformResult.errorKey as string, transformResult.errorParams)
					: t(transformResult.errorKey as string);
				setErrors(new Error(errorMessage));

				return;
			}

			if (transformResult.payload) {
				await submitOrgStructureImport({payload: transformResult.payload});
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

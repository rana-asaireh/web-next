import {useLocale, useTranslations} from 'next-intl';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	ICompany,
	ICompanyFormData,
	IUseCompanyFormModalProps,
	IUseCompanyFormModalReturn
} from '@company/_lib/models/company.interface';
import {getCompanyFormSchema} from '@company/_lib/utils/company-schema';
import {useEffect} from 'react';
import {removeEmptyFields} from '@bloovo/web-core/utils';
import useCompanyListActions from './use-company-list-actions';

/**
 * Hook for managing company form modal logic
 *
 * @param props - Hook configuration
 * @param props.company - Company data for edit mode (undefined for create)
 * @param props.queryString - Query string for cache revalidation
 * @param props.onClose - Callback to close the modal
 * @returns Form state, schema, and handlers
 */
export const useCompanyFormModal = ({
	company,
	queryString,
	onClose
}: IUseCompanyFormModalProps): IUseCompanyFormModalReturn => {
	const t = useTranslations('companies');
	const locale = useLocale();
	const isEditMode = !!company?._id;
	const inputSchema = getCompanyFormSchema({t, locale: locale as LANGUAGES_ABBREVIATION});

	const getDefaultValues = (company?: ICompany): ICompanyFormData | undefined => {
		if (!company) {
			return;
		}

		return {
			...company,
			country: company.country?._id,
			city: company.city?._id,
			sector: company.sector?._id
		};
	};

	const form = useZodForm<ICompanyFormData>({
		inputSchema
	});

	useEffect(() => {
		form.reset(getDefaultValues(company));
	}, [company]);

	const handleClose = () => {
		form.reset({});
		onClose();
	};

	const {onSubmit: submitAction} = useCompanyListActions({
		queryString,
		closeModal: handleClose
	});

	const onSubmit = async (formData: ICompanyFormData): Promise<void> => {
		const actionType = isEditMode ? 'update' : 'create';
		const rawPayload = isEditMode ? {...formData, _id: company?._id} : formData;
		removeEmptyFields({data: rawPayload, withEmptyStringRemoving: true});

		await submitAction({
			formValue: rawPayload,
			actionType
		});
	};

	const modalTitle = isEditMode ? t('update') : t('create_new_company');

	return {
		form,
		inputSchema,
		isSubmitting: form.formState.isSubmitting,
		modalTitle,
		onSubmit,
		handleClose
	};
};

export default useCompanyFormModal;

import {useLocale, useTranslations} from 'next-intl';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useCompanyListActions} from './use-company-list-actions';
import {
	ICompany,
	ICompanyFormData,
	IUseCompanyFormModalProps,
	IUseCompanyFormModalReturn
} from '@graduates/_lib/models/company.interface';
import {getCompanyFormSchema} from '@graduates/_lib/utils/company-schema';
import {useEffect} from 'react';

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
	const t = useTranslations('company');
	const locale = useLocale();
	const isEditMode = !!company?._id;
	const inputSchema = getCompanyFormSchema({t, locale: locale as LANGUAGES_ABBREVIATION});

	const getDefaultValues = (company?: ICompany): ICompanyFormData => {
		if (!company) {
			return {
				name: '',
				cr_number: '',
				country: '',
				city: '',
				sector: '',
				contactPerson: {
					name: '',
					title: '',
					phoneNumber: '',
					email: ''
				}
			};
		}

		return {
			...company,
			contactPerson: {
				...company.contactPerson
			}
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
		form.clearErrors();
		onClose();
	};

	const {onSubmit: submitAction, isSubmitting} = useCompanyListActions({
		queryString,
		closeModal: handleClose
	});

	const handleSubmit = () => {
		const onFormSubmit = async (formData: ICompanyFormData) => {
			const actionType = isEditMode ? 'update' : 'create';
			const payload = isEditMode ? {...formData, _id: company?._id} : formData;

			await submitAction({
				formValue: payload,
				actionType
			});
		};

		return form.handleSubmit(onFormSubmit, handleFormErrors)();
	};

	const modalTitle = isEditMode ? t('update') : t('create_new_company');
	const submitLabel = t('save');
	const closeLabel = t('cancel');

	return {
		form,
		inputSchema,
		isSubmitting,
		modalTitle,
		submitLabel,
		closeLabel,
		handleSubmit,
		handleClose
	};
};

export default useCompanyFormModal;

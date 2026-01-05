import {useCallback} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useAgencyListActions} from './use-agency-list-actions';
import {
	IAgency,
	IAgencyFormData,
	IUseAgencyFormModalProps,
	IUseAgencyFormModalReturn
} from '../models/agency.interface';
import {getAgencyFormSchema} from '../utils/agency.schema';

/**
 * Hook for managing agency form modal logic
 *
 * @param props - Hook configuration
 * @param props.agency - Agency data for edit mode (undefined for create)
 * @param props.queryString - Query string for cache revalidation
 * @param props.onClose - Callback to close the modal
 * @param props.opened - Whether the modal is currently open
 * @returns Form state, schema, and handlers
 */
export const useAgencyFormModal = ({
	agency,
	queryString,
	onClose
}: IUseAgencyFormModalProps): IUseAgencyFormModalReturn => {
	const t = useTranslations('agency');
	const locale = useLocale();
	const isEditMode = !!agency?._id;
	const inputSchema = getAgencyFormSchema({t, locale, isEditMode});
	const getDefaultValues = (agency?: IAgency): IAgencyFormData => {
		if (!agency) {
			return {
				name: '',
				first_name: '',
				last_name: '',
				email: '',
				phone_number: '',
				country: '',
				city: ''
			};
		}

		return {
			...agency,
			country: agency.country?._id || '',
			city: agency.city?._id || ''
		};
	};

	const form = useZodForm<IAgencyFormData>({
		inputSchema,
		defaultValues: getDefaultValues(agency)
	});

	const {onSubmit: submitAction, isSubmitting} = useAgencyListActions({
		queryString,
		closeModal: onClose
	});

	const handleSubmit = useCallback(() => {
		const onFormSubmit = async (formData: IAgencyFormData) => {
			const actionType = isEditMode ? 'update' : 'create';
			const payload = isEditMode ? {...formData, _id: agency?._id} : formData;

			await submitAction({
				formValue: payload,
				actionType
			});
		};

		return form.handleSubmit(onFormSubmit, handleFormErrors)();
	}, [form, isEditMode, agency, submitAction]);

	return {
		form,
		inputSchema,
		isSubmitting,
		isEditMode,
		handleSubmit
	};
};

export default useAgencyFormModal;

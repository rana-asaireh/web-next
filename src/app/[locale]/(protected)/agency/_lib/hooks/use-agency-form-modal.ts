import {useLocale, useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useAgencyListActions} from './use-agency-list-actions';
import {
	IAgency,
	IAgencyFormData,
	IUseAgencyFormModalProps,
	IUseAgencyFormModalReturn
} from '@agency/_lib/models/agency.interface';
import {getAgencyFormSchema} from '@agency/_lib/utils/agency.schema';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useEffect} from 'react';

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
	const {settings: {default_values} = {}} = useWebsiteSettings();
	const {job_post_country_of_residence = {_id: ''}} = default_values || {};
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
				country: job_post_country_of_residence._id,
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
		inputSchema
	});

	useEffect(() => {
		form.reset(getDefaultValues(agency));
	}, [agency]);

	const handleClose = () => {
		form.reset({});
		form.clearErrors();
		onClose();
	};

	const {onSubmit: submitAction, isSubmitting} = useAgencyListActions({
		queryString,
		closeModal: handleClose
	});

	const handleSubmit = () => {
		const onFormSubmit = async (formData: IAgencyFormData) => {
			const actionType = isEditMode ? 'update' : 'create';
			const payload = isEditMode ? {...formData, _id: agency?._id} : formData;

			await submitAction({
				formValue: payload,
				actionType
			});
		};

		return form.handleSubmit(onFormSubmit, handleFormErrors)();
	};

	return {
		form,
		inputSchema,
		isSubmitting,
		isEditMode,
		handleSubmit,
		handleClose
	};
};

export default useAgencyFormModal;

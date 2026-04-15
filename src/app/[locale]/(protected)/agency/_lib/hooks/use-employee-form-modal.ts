import {useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useAgencyEmployeeListActions} from './use-agency-employee-list-actions';
import {
	IAgencyEmployee,
	IAgencyEmployeeBaseData,
	IEmployeeFormModalBase,
	IUseEmployeeFormModalReturn
} from '@agency/_lib/models/agency-employee.interface';
import {getEmployeeFormSchema} from '@agency/_lib/utils/employee.schema';
import {useEffect} from 'react';

/**
 * Hook for managing employee form modal logic
 *
 * @param props - Hook configuration
 * @param props.employee - Employee data for edit mode (undefined for create)
 * @param props.agencyId - Parent agency ID
 * @param props.onClose - Callback to close the modal
 * @returns Form state, schema, and handlers
 */
export const useEmployeeFormModal = ({
	employee,
	agencyId,
	onClose
}: IEmployeeFormModalBase): IUseEmployeeFormModalReturn => {
	const t = useTranslations('agency');
	const isEditMode = !!employee?._id;
	const inputSchema = getEmployeeFormSchema({t, isEditMode});
	const form = useZodForm<IAgencyEmployeeBaseData>({
		inputSchema
	});
	const handleClose = () => {
		form.reset({
			first_name: '',
			last_name: '',
			email: '',
			phone_number: ''
		});
		form.clearErrors();
		onClose();
	};
	const {onSubmit: submitAction, isSubmitting} = useAgencyEmployeeListActions({
		closeModal: handleClose
	});
	const getDefaultValues = (employee?: IAgencyEmployee | null): IAgencyEmployeeBaseData => {
		if (!employee) {
			return {
				first_name: '',
				last_name: '',
				email: '',
				phone_number: ''
			};
		}

		return {
			first_name: employee.first_name || '',
			last_name: employee.last_name || '',
			email: employee.email || '',
			phone_number: employee.phone_number || ''
		};
	};

	useEffect(() => {
		form.reset(getDefaultValues(employee));

		return () => {
			form.reset({
				first_name: '',
				last_name: '',
				email: '',
				phone_number: ''
			});
		};
	}, [employee]);

	const handleSubmit = async (formData: IAgencyEmployeeBaseData) => {
		const actionType = isEditMode ? 'update' : 'create';
		const payload = {
			...formData,
			parent: agencyId,
			...(isEditMode && {_id: employee?._id})
		};

		await submitAction({
			formValue: payload,
			actionType
		});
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

export default useEmployeeFormModal;

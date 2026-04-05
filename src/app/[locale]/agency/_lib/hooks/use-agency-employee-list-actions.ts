import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {AGENCY_EMPLOYEE_APIS} from '@agency/_lib/constants/apis';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {IUseAgencyEmployeeListActionsReturn} from '@agency/_lib/models/agency-employee.interface';
import {useError} from '@bloovo/web-core/hooks';
import {useSearchParams} from 'next/navigation';
import {ActionType} from '@core-adapter/_lib/model/form.type';

/**
 * Hook for managing agency employee actions like create, update, delete, and restore.
 * @param   options - The hook's configuration options.
 * @param {() => void} [options.closeModal] - An optional function to close a modal after a successful action.
 * @returns {IUseAgencyEmployeeListActionsReturn} An object containing the `onSubmit` async function and the `isSubmitting` boolean state.
 */
export const useAgencyEmployeeListActions = ({
	closeModal
}: {
	closeModal?: () => void;
}): IUseAgencyEmployeeListActionsReturn => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	const queryString = params.toString();
	const t = useTranslations('agency');
	const [isSubmitting, setIsSubmitting] = useState(false);
	const {setErrors} = useError();

	const employeeActions = () => {
		return {
			create: async ({...payload}: FieldValues) => {
				await kbFetch(AGENCY_EMPLOYEE_APIS.CREATE, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: FieldValues) => {
				await kbFetch(AGENCY_EMPLOYEE_APIS.UPDATE({employeeId: payload._id}), {
					method: 'PUT',
					payload
				});
			},
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(AGENCY_EMPLOYEE_APIS.DELETE({employeeId: payload._id, isRestore: false}), {
					method: 'DELETE'
				});
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(AGENCY_EMPLOYEE_APIS.DELETE({employeeId: payload._id, isRestore: true}), {
					method: 'DELETE'
				});
			}
		};
	};

	const onSubmit = async ({formValue, actionType}: {formValue: FieldValues; actionType: ActionType}) => {
		setIsSubmitting(true);
		try {
			const actions = employeeActions();

			await actions[actionType](formValue);

			showSuccessToast({
				message: getSuccessMessage({actionType, employee: formValue})
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [`${AGENCY_EMPLOYEE_APIS.GET_AGENCY_EMPLOYEE_APIS}?${queryString}`]
			});

			closeModal?.();
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsSubmitting(false);
		}
	};

	const getSuccessMessage = ({actionType, employee}: {actionType: ActionType; employee: FieldValues}): string => {
		const messages: Record<ActionType, string> = {
			create: t('employee_added_successfully', {value: `${employee.first_name} ${employee.last_name}`}),
			update: t('employee_updated_successfully', {value: `${employee.first_name} ${employee.last_name}`}),
			delete: t('employee_deleted_successfully', {value: `${employee.first_name} ${employee.last_name}`}),
			restore: t('employee_restored_successfully', {value: `${employee.first_name} ${employee.last_name}`})
		};

		return messages[actionType] || '';
	};

	return {
		onSubmit,
		isSubmitting
	};
};

export default useAgencyEmployeeListActions;

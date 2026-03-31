import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {AGENCY_EMPLOYEE_APIS} from '@agency/_lib/constants/apis';
import {
	IAgencyEmployee,
	IAgencyEmployeeList,
	IUseAgencyEmployeeListReturn
} from '@agency/_lib/models/agency-employee.interface';
import {useSearchParams} from 'next/navigation';
import {AGENCY_EMPLOYEE_PERMISSIONS} from '@agency/_lib/permissions/agency-employee.permissions';
import {useState} from 'react';
import {useDisclosure} from '@mantine/hooks';
import useAgencyEmployeeListActions from '@agency/_lib/hooks/use-agency-employee-list-actions';
import {ActionType} from '@core-adapter/_lib/model/form.type';

/**
 * Hook for fetching and managing agency employee list data.
 *
 * @param {object} options - The hook's configuration options.
 * @param {string} [options.queryString] - The query string for filtering and pagination.
 * @returns {IUseAgencyEmployeeListReturn} Object containing employee list data.
 */
const useAgencyEmployeeList = ({agencyId}: {agencyId: string}): IUseAgencyEmployeeListReturn => {
	const searchParams = useSearchParams();
	const {onSubmit} = useAgencyEmployeeListActions({});

	const [employeeFormOpened, {open: openEmployeeForm, close: closeEmployeeForm}] = useDisclosure(false);
	const [selectedEmployee, setSelectedEmployee] = useState<IAgencyEmployee | null>(null);
	const params = new URLSearchParams(searchParams);

	// Set default page and add parent agency id
	if (!params.get('page')) params.set('page', '1');
	params.set('parent', agencyId);

	const queryString = params.toString();
	const {data: employeeList, isLoading} = useKbFetch<IAgencyEmployeeList>({
		url: `${AGENCY_EMPLOYEE_APIS.GET_AGENCY_EMPLOYEE_APIS}?${queryString}`
	});
	const agencyEmployeeRequiredPermissions = {
		add: [],
		edit: AGENCY_EMPLOYEE_PERMISSIONS.canUpdateEmployee().requiredPermissions || [],
		deleteRestore: AGENCY_EMPLOYEE_PERMISSIONS.canDeleteRestoreEmployee().requiredPermissions || []
	};

	const onClickEditButton = ({employee}: {employee: IAgencyEmployee}) => {
		setSelectedEmployee(employee);
		openEmployeeForm();
	};
	const onCloseEmployeeForm = () => {
		setSelectedEmployee(null);
		closeEmployeeForm();
	};
	const onClickDeleteButton = async ({employee, actionType}: {employee: IAgencyEmployee; actionType: ActionType}) => {
		await onSubmit({
			formValue: employee,
			actionType: actionType as ActionType
		});
	};

	return {
		employeeList,
		isLoading,
		agencyEmployeeRequiredPermissions,
		onClickEditButton,
		selectedEmployee,
		employeeFormOpened,
		openEmployeeForm,
		closeEmployeeForm,
		onCloseEmployeeForm,
		onClickDeleteButton
	};
};

export default useAgencyEmployeeList;

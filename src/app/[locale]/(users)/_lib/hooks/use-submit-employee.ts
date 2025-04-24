import {jbFetch} from '@/core/utils/http/jb-fetch';
import {IEmployeePayload} from '../models/roles-permissions.interface';
import {EMPLOYEES_APIS} from '../constants/apis';
import {useState} from 'react';
import {IEmployee} from '../models/employee.interface';
import useError from '@hooks/use-error';
import {Errors} from '@core/models/error.class';
import {useRouter} from 'next/navigation';
import {EMPLOYEES_SETTINGS_ROUTES} from '@settings/_lib/constants/constants';
import {revalidateEmployeesList} from '../utils/employee';
import {extractAllKeys} from '@/core/utils/general';

const useSubmitEmployee = (): {
	error: Errors | null;
	loading: boolean;
	submitEmployee: ({
		payload,
		employeeId,
		isEditMode
	}: {
		payload: IEmployeePayload;
		employeeId?: string;
		isEditMode?: boolean;
	}) => Promise<void>;
} => {
	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();

	const getEmployeePermissionsFromPayload = ({
		payload
	}: {
		payload: IEmployeePayload;
	}): string[] => {
		const {
			'company-profile': companyProfile,
			'candidate-search': candidateSearch,
			dashboard,
			jobs,
			applications,
			settings
		} = payload;

		return extractAllKeys({
			data: {
				...(dashboard && {dashboard}),
				...(jobs && {jobs}),
				...(companyProfile && {'company-profile': companyProfile}),
				...(candidateSearch && {'candidate-search': candidateSearch}),
				...(applications && {applications}),
				...(settings && {settings})
			}
		});
	};

	const submitEmployee = async ({
		payload,
		employeeId,
		isEditMode = false
	}: {
		payload: IEmployeePayload;
		employeeId?: string;
		isEditMode?: boolean;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		const roles = payload?.roles;
		try {
			const response = await jbFetch<IEmployee>(
				isEditMode
					? EMPLOYEES_APIS.EDIT_EMPLOYEE.replace(
						'{id}',
							employeeId as string
					)
					: EMPLOYEES_APIS.CREATE_EMPLOYEE,
				{
					method: isEditMode ? 'PUT' : 'POST',
					payload: {
						...payload,
						roles: roles?.length ? roles : undefined,
						permissions: getEmployeePermissionsFromPayload({
							payload
						}),
						grantedAllAccessControl: false
					}
				}
			);

			if (response) {
				await revalidateEmployeesList({employeeId});
				router.push(EMPLOYEES_SETTINGS_ROUTES.EMPLOYEES);
			}
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setLoading(false);
		}
	};

	return {error, loading, submitEmployee};
};

export default useSubmitEmployee;

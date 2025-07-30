import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {EMPLOYEES_APIS} from '../constants/apis';
import {IEmployee} from '../models/employee.interface';
import {useParams} from 'next/navigation';

const useEmployee = (): {
	employee?: IEmployee;
	loading?: boolean;
} => {
	const params = useParams();
	const employeeId = params['employeeId'] as string;
	const {data, isLoading} = useKbFetch<IEmployee>({
		url: `${EMPLOYEES_APIS.GET_EMPLOYEE_DETAILS}`.replace(
			'{id}',
			employeeId
		),
		shouldHitApi: !!employeeId
	});

	return {
		employee: data,
		loading: isLoading
	};
};

export default useEmployee;

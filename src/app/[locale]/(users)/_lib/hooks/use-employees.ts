import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {EMPLOYEES_APIS} from '../constants/apis';
import {IEmployees} from '../models/employee.interface';
import {useState} from 'react';
import dayjs from 'dayjs';
import {useRouter} from 'next/navigation';
import {EMPLOYEES_SETTINGS_ROUTES} from '@settings/_lib/constants/constants';
import {useError} from '@bloovo/web-core/hooks';
import {ITranslateFunction, Errors} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';

const useEmployees = ({
	queryString,
	t
}: {
	queryString?: string;
	t?: ITranslateFunction;
}): {
	employees?: IEmployees;
	loading?: boolean;
	exportLoading?: boolean;
	error: Errors | null;
	exportEmployees: () => Promise<void>;
	handleRouteIntoAddEmployeePage: () => void;
} => {
	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();

	const {data, isLoading} = useKbFetch<IEmployees>({
		url: `${EMPLOYEES_APIS.GET_EMPLOYEES_LIST}${queryString}`
	});

	const exportEmployees = async (): Promise<void> => {
		resetErrors();
		setLoading(true);

		// Add the current date to the query parameters
		const currentDate = dayjs().format('YYYY-MM-DD');
		const delimiter = queryString ? '&' : '?';
		const exportUrl = `${EMPLOYEES_APIS.EXPORT_EMPLOYEES_LIST}${queryString}${delimiter}currentDate=${currentDate}`;

		const response = await kbFetch<{message: string}>(exportUrl)
			.catch((error) => {
				setErrors(error as Errors);
			})
			.finally(() => {
				setLoading(false);
			});
		if (response?.message) {
			showSuccessToast({
				title: t && t('generating_report'),
				message: response.message
			});
		}
	};

	const handleRouteIntoAddEmployeePage = (): void => {
		router.push(EMPLOYEES_SETTINGS_ROUTES.NEW_EMPLOYEE);
	};

	return {
		employees: data,
		loading: isLoading,
		exportLoading: loading,
		error,
		exportEmployees,
		handleRouteIntoAddEmployeePage
	};
};

export default useEmployees;

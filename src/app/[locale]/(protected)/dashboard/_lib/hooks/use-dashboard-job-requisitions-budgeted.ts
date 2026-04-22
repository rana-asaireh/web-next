import {useSearchParams} from 'next/navigation';
import {useFormContext, useWatch} from 'react-hook-form';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {IDashboardBudgetedVacancies, IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';

export const useDashboardJobRequisitionsBudgeted = (): {
	budgetedData: IDashboardBudgetedVacancies | undefined;
	isLoading: boolean;
} => {
	const searchParams = useSearchParams();
	const {control} = useFormContext<IDashboardFormData>();
	const budgeted_year = useWatch({control, name: 'budgeted_year'}) as string | undefined;

	const queryString = convertSearchParamsToQueryString({
		searchParams: {
			...Object.fromEntries(searchParams?.entries() || []),
			...(budgeted_year && {budgeted_year})
		}
	});

	const {data: budgetedData, isLoading} = useKbFetch<IDashboardBudgetedVacancies>({
		url: `${API_LINKS.JOB_REQUISITIONS_BUDGETED}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	return {
		budgetedData,
		isLoading
	};
};

export default useDashboardJobRequisitionsBudgeted;

import {useSearchParams} from 'next/navigation';
import {useFormContext, useWatch} from 'react-hook-form';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {IDashboardFormData, IDashboardRequestedVacanciesStats} from '@dashboard/_lib/models/dashboard.interface';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';

export const useDashboardJobRequisitionsRequested = (): {
	requestedStatsData: IDashboardRequestedVacanciesStats | undefined;
	isLoading: boolean;
} => {
	const searchParams = useSearchParams();
	const {control} = useFormContext<IDashboardFormData>();
	const requested_year = useWatch({control, name: 'requested_year'}) as string | undefined;

	const queryString = convertSearchParamsToQueryString({
		searchParams: {
			...Object.fromEntries(searchParams?.entries() || []),
			...(requested_year && {requested_year})
		}
	});

	const {data: requestedStatsData, isLoading} = useKbFetch<IDashboardRequestedVacanciesStats>({
		url: `${API_LINKS.JOB_REQUISITIONS_REQUESTED_STATS}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	return {
		requestedStatsData,
		isLoading
	};
};

export default useDashboardJobRequisitionsRequested;

import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {useSearchParams} from 'next/navigation';
import {ISharedJobsList, ISharedJobsReturn} from '@agency/_lib/models/agency-shared-jobs.interface';

export const useSharedJobsDetails = ({agencyId}: {agencyId: string}): ISharedJobsReturn => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();
	const {
		data: sharedJobsData,
		isLoading,
		error: sharedJobsError
	} = useKbFetch<ISharedJobsList>({
		url: `${AGENCY_APIS.GET_SHEARED_JOBS({agencyId})}&${queryString}`
	});

	return {sharedJobsData, isLoading, sharedJobsError};
};

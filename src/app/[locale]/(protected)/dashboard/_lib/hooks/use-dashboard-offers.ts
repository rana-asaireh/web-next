import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {IDashboardOffers, IUseDashboardOffers} from '@dashboard/_lib/models/dashboard-offers.interface';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';

export const useDashboardOffers = (): IUseDashboardOffers => {
	const searchParams = useSearchParams();
	const queryString = convertSearchParamsToQueryString({
		searchParams: Object.fromEntries(searchParams?.entries() || [])
	});

	const {data, isLoading} = useKbFetch<IDashboardOffers>({
		url: `${API_LINKS.APPLICANTS_ANALYSIS}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	return {
		offersData: data,
		isLoading
	};
};

export default useDashboardOffers;

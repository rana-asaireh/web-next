import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {IDashboardOffers, IUseDashboardOffers} from '@dashboard/_lib/models/dashboard-offers.interface';

export const useDashboardOffers = (): IUseDashboardOffers => {
	const searchParams = useSearchParams();
	const queryString = new URLSearchParams(Array.from(searchParams?.entries() || [])).toString();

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

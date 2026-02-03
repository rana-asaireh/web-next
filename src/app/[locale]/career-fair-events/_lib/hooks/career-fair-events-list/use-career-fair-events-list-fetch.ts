import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useSearchParams} from 'next/navigation';
import {CAREER_FAIR_EVENTS_API_LINKS} from '@career/_lib/constants/apis';
import {
	ICareerFairEventsResponse,
	IUseCareerFairEventsListFetch
} from '@career/_lib/models/career-fair-events.interface';

const useCareerFairEventsListFetch = (): IUseCareerFairEventsListFetch => {
	const searchParams = useSearchParams();
	const page = searchParams.get('page') ?? '1';
	const params = new URLSearchParams(searchParams.toString());
	params.delete('page');

	const restQueryString = params.toString() ? `&${params.toString()}` : '';

	const {
		data: careerFairEventsList,
		isLoading,
		error
	} = useKbFetch<ICareerFairEventsResponse>({
		url: `${CAREER_FAIR_EVENTS_API_LINKS.GET_ALL}?page=${page}${restQueryString}&sort=created_at:desc`
	});

	return {
		careerFairEventsList,
		isLoading,
		error
	};
};

export default useCareerFairEventsListFetch;

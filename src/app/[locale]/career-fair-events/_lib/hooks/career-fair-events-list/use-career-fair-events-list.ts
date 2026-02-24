import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useSearchParams} from 'next/navigation';
import {CAREER_FAIR_EVENTS_API_LINKS} from '@career/_lib/constants/apis';
import {
	ICareerFairEventsResponse,
	IUseCareerFairEventsListFetch
} from '@career/_lib/models/career-fair-events.interface';

const useCareerFairEventsList = (): IUseCareerFairEventsListFetch => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const {
		data: careerFairEventsList,
		isLoading,
		error
	} = useKbFetch<ICareerFairEventsResponse>({
		url: `${CAREER_FAIR_EVENTS_API_LINKS.GET_ALL}?${queryString}&sort=created_at:desc`
	});

	return {
		careerFairEventsList,
		isLoading,
		error
	};
};

export default useCareerFairEventsList;

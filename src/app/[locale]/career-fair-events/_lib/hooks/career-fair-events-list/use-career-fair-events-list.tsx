import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useSearchParams} from 'next/navigation';
import {CAREER_FAIR_EVENTS_API_LINKS} from '@career/_lib/constants/apis';
import {ICareerFairEventsResponse} from '@career/_lib/models/career-fair-events.interface';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';
import {useRouter} from 'next/navigation';
import {Errors} from '@bloovo/web-core/models';

const useCareerFairEventsList = (): {
	careerFairEventsList: ICareerFairEventsResponse | undefined;
	isLoading: boolean;
	onClickCreateButton: () => void;
	error?: Errors | null;
} => {
	const router = useRouter();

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
		url: `${CAREER_FAIR_EVENTS_API_LINKS.GET_CAREER_FAIR_EVENTS}?page=${page}${restQueryString}&sort=created_at:desc`
	});
	const onClickCreateButton = () => {
		handleRouting({
			targetUrl: CAREER_FAIR_EVENTS_ROUTES.CAREER_FAIR_EVENTS_CREATE,
			router
		});
	};

	return {
		onClickCreateButton,
		careerFairEventsList,
		isLoading,
		error
	};
};

export default useCareerFairEventsList;

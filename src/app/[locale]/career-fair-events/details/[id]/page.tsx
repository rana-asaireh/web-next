'use client';

import {useParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {CAREER_FAIR_EVENTS_API_LINKS} from '@career/_lib/constants/apis';
import {ICareerFairEvent} from '@career/_lib/models/career-fair-events.interface';
import CareerFairEventDetails from '@career/_lib/components/career-fair-event-details/career-fair-event-details';
import CareerFairEventDetailsLoading from '@career/_lib/components/career-fair-event-details/career-fair-event-details-loading';

const CareerFairEventsDetailsPage = (): React.ReactNode => {
	const {id} = useParams<{id: string}>();

	const {data: careerFairEventData, isLoading} = useKbFetch<ICareerFairEvent>({
		url: `${CAREER_FAIR_EVENTS_API_LINKS.GET_BY_ID(id)}?populate=true&with_form=true`
	});

	if (isLoading) {
		return <CareerFairEventDetailsLoading />;
	}

	return <CareerFairEventDetails careerFairEventData={careerFairEventData} />;
};

export default CareerFairEventsDetailsPage;

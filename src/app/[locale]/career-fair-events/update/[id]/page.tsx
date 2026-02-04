'use client';

import {useParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {CAREER_FAIR_EVENTS_API_LINKS} from '@career/_lib/constants/apis';
import {ICareerFairEvent} from '@career/_lib/models/career-fair-events.interface';
import CareerFairEventForm from '@career/_lib/components/career-fair-event-form/career-fair-event-form';
import CareerFairEventFormLoading from '@career/_lib/components/career-fair-event-form/career-fair-event-form-loading';

const CareerFairEventsUpdatePage = (): React.ReactNode => {
	const {id} = useParams<{id: string}>();

	const {data: careerFairEventData, isLoading} = useKbFetch<ICareerFairEvent>({
		url: CAREER_FAIR_EVENTS_API_LINKS.GET_BY_ID(id)
	});

	if (isLoading) {
		return <CareerFairEventFormLoading />;
	}

	return <CareerFairEventForm careerFairEventData={careerFairEventData} />;
};

export default CareerFairEventsUpdatePage;

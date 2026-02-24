'use client';

import {useParams} from 'next/navigation';
import CareerFairEventForm from '@career/_lib/components/career-fair-event-form/career-fair-event-form';
import CareerFairEventFormLoading from '@career/_lib/components/career-fair-event-form/career-fair-event-form-loading';
import {useCareerFairEventById} from '@career/_lib/hooks/use-career-fair-event-by-id';

const CareerFairEventsUpdatePage = (): React.ReactNode => {
	const {id} = useParams<{id: string}>();
	const {data: careerFairEventData, isLoading} = useCareerFairEventById({id});

	if (isLoading) {
		return <CareerFairEventFormLoading />;
	}

	return <CareerFairEventForm careerFairEventData={careerFairEventData} />;
};

export default CareerFairEventsUpdatePage;

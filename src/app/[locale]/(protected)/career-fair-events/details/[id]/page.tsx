'use client';

import {useParams} from 'next/navigation';
import CareerFairEventDetails from '@career/_lib/components/career-fair-event-details/career-fair-event-details';
import CareerFairEventDetailsLoading from '@career/_lib/components/career-fair-event-details/career-fair-event-details-loading';
import {useCareerFairEventById} from '@career/_lib/hooks/use-career-fair-event-by-id';

const CareerFairEventsDetailsPage = (): React.ReactNode => {
	const {id} = useParams<{id: string}>();
	const queryString = 'populate=true&with_form=true';
	const {data: careerFairEventData, isLoading} = useCareerFairEventById({id, queryString});

	if (isLoading) {
		return <CareerFairEventDetailsLoading />;
	}

	return <CareerFairEventDetails careerFairEventData={careerFairEventData} />;
};

export default CareerFairEventsDetailsPage;

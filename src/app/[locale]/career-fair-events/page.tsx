'use client';

import React, {ReactNode} from 'react';
import {CAREER_FAIR_EVENTS_API_LINKS} from '@career/_lib/constants/apis';
import CareerFairEventsListLoading from '@career/_lib/components/career-fair-events-list/career-fair-events-list-loading';
import {CareerFairEventsListHeader} from '@career/_lib/components/career-fair-events-list/career-fair-events-list-header';
import {SimpleGrid} from '@mantine/core';
import {ICareerFairEvent} from '@career/_lib/models/career-fair-events.interface';
import {CareerFairEventsCard} from '@career/_lib/components/career-fair-events-list/career-fair-events-card';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import useCareerFairEventsList from '@career/_lib/hooks/career-fair-events-list/use-career-fair-events-list';

const CareerFairEventsPage = (): ReactNode => {
	const {careerFairEventsList, isLoading, error} = useCareerFairEventsList();
	const {docs: careerFairEventsDocs, page, totalPages, totalDocs} = careerFairEventsList || {};

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			totalDocs={totalDocs}
			page={page}
			pages={totalPages}
			searchResetConfig={{
				keepQueryParams: ['status'],
				keysToRevalidate: [CAREER_FAIR_EVENTS_API_LINKS.GET_ALL]
			}}
			searchCustomConfigs={{
				customSearchKey: 'query'
			}}
			error={error}
			contentLoading={<CareerFairEventsListLoading />}
			headerSecondaryChildren={<CareerFairEventsListHeader />}
		>
			{!!careerFairEventsDocs?.length && (
				<SimpleGrid cols={{base: 1, lg: 2}}>
					{careerFairEventsDocs.map((careerFairEvent: ICareerFairEvent) => (
						<CareerFairEventsCard key={careerFairEvent._id} careerFairEvent={careerFairEvent} />
					))}
				</SimpleGrid>
			)}
		</KbPrimaryListLayout>
	);
};

export default CareerFairEventsPage;

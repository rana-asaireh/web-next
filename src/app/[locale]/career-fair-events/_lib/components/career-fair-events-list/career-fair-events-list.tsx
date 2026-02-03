'use client';

import React, {ReactNode} from 'react';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import useCareerFairEventsList from '@career/_lib/hooks/career-fair-events-list/use-career-fair-events-list';
import {CAREER_FAIR_EVENTS_API_LINKS} from '@career/_lib/constants/apis';
import {CareerFairEventsListHeaderActions} from '@career/_lib/components/career-fair-events-list/career-fair-events-list-header-actions';
import CareerFairEventsListLoading from '@career/_lib/components/career-fair-events-list/career-fair-events-list-loading';

const CareerFairEventsList = (): ReactNode => {
	const {careerFairEventsList, isLoading, onClickCreateButton, error} = useCareerFairEventsList();

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			totalDocs={careerFairEventsList?.docs?.length}
			page={careerFairEventsList?.page}
			pages={careerFairEventsList?.totalPages}
			searchResetConfig={{
				keepQueryParams: ['status'],
				keysToRevalidate: [CAREER_FAIR_EVENTS_API_LINKS.GET_CAREER_FAIR_EVENTS]
			}}
			error={error}
			contentLoading={<CareerFairEventsListLoading />}
			headerSecondaryChildren={<CareerFairEventsListHeaderActions handleCreate={onClickCreateButton} />}
		>
			{!!careerFairEventsList?.docs?.length && <SimpleGrid spacing="sm" cols={1}></SimpleGrid>}
		</KbPrimaryListLayout>
	);
};

export default CareerFairEventsList;

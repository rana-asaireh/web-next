'use client';

import {SimpleGrid, Text} from '@mantine/core';
import React from 'react';
import {ICareerFairEvent} from '@career/_lib/models/career-fair-events.interface';
import useCandidateSearchFetch from '@search/_lib/hooks/use-candidate-fetch';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import CareerFairAppliedCandidatesLoading from '@career/_lib/components/career-fair-event-details/career-fair-applied-candidates-loading';
import CareerFairEventCandidateItem from './career-fair-event-candidate-item';
import {CANDIDATE_SEARCH_API_LINKS} from '@search/_lib/constants/apis';
import {getCareerFaiAppliedCandidateFilterSchema} from '@career/_lib/utils/career-fair-applied-candidate-schema';

const CareerFairAppliedCandidates: React.FC<{careerFairEventData: ICareerFairEvent}> = ({careerFairEventData}) => {
	const t = useTranslations('career_fair_event');
	const careerFairEventId = careerFairEventData?._id;
	const {candidateListData, errorCandidateList, isCandidateListLoading} = useCandidateSearchFetch({
		additionalParams: {
			paramKey: 'career_fair_event',
			paramValue: careerFairEventId
		}
	});
	const {page, totalPages, totalDocs, docs: candidateListDocs = []} = candidateListData || {};

	return (
		<>
			<Text fw="bold" fz={{sm: '18'}} c={LAYOUT_COLORS.HEADING}>
				{t('applied_candidates_using_the_career_fair')}
			</Text>
			<KbPrimaryListLayout
				isLoading={isCandidateListLoading}
				page={page}
				pages={totalPages}
				error={errorCandidateList}
				totalDocs={totalDocs}
				additionalParams={{
					career_fair_event: [careerFairEventId]
				}}
				filterSchemaProps={{
					filterSchema: getCareerFaiAppliedCandidateFilterSchema({t}),
					apiLink: CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST
				}}
				contentLoading={<CareerFairAppliedCandidatesLoading />}
				searchResetConfig={{
					keysToRevalidate: [CANDIDATE_SEARCH_API_LINKS.CANDIDATE_SEARCH_LIST]
				}}
			>
				<SimpleGrid cols={{base: 1, lg: 2}}>
					{candidateListDocs?.map((candidateData) => (
						<CareerFairEventCandidateItem key={candidateData._id} candidateData={candidateData} />
					))}
				</SimpleGrid>
			</KbPrimaryListLayout>
		</>
	);
};

export default CareerFairAppliedCandidates;

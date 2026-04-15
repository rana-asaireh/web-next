'use client';

import {Flex, Group, Stack, Text} from '@mantine/core';
import React from 'react';
import {useTranslations} from 'next-intl';
import {ICareerFairEvent} from '@career/_lib/models/career-fair-events.interface';
import {CareerFairEventsCard} from '@career/_lib/components/career-fair-events-list/career-fair-events-card';
import useCandidateSearchFetch from '@search/_lib/hooks/use-candidate-fetch';
import CareerFairAppliedCandidates from '@career/_lib/components/career-fair-event-details/career-fair-applied-candidates';
import {useCareerFairEventDetails} from '@career/_lib/hooks/career-fair-event-details/use-career-fair-event-details';
import {KbButton} from '@bloovo/web-core/ui';
import {KbNoResultWrapper} from '@core-adapter/_lib/components/kb-no-result-wrapper/kb-no-result-wrapper';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';

const CareerFairEventDetails: React.FC<{careerFairEventData?: ICareerFairEvent}> = ({careerFairEventData}) => {
	const t = useTranslations('career_fair_event');
	const careerFairEventId = careerFairEventData?._id || '';
	const {canShowDeleteButton} = useCandidateSearchFetch({
		additionalParams: {
			paramKey: 'career_fair_event',
			paramValue: careerFairEventId
		}
	});
	const {isDownloadCareerFairReportLoading, handleDownloadCareerFairReport} = useCareerFairEventDetails({
		careerFairEventId,
		jobTitle: careerFairEventData?.job_title || ''
	});

	return (
		<>
			<Flex
				w="100%"
				justify="space-between"
				align={{base: 'flex-start', sm: 'center'}}
				mb={{base: 'sm', sm: 'md'}}
				direction={{base: 'column', sm: 'row'}}
			>
				<Text fw={700} fz={{base: 'md', sm: '18'}} mb={0}>
					{t('career_fair_Event_details')}
				</Text>
				<Group gap="sm" justify="space-between" w={{base: '100%', sm: 'auto'}}>
					<KbButton
						schema={{
							label: t('download_career_fair_report'),
							size: 'lg',
							fullWidth: false,
							loading: isDownloadCareerFairReportLoading
						}}
						onClick={handleDownloadCareerFairReport}
					/>
					<KbBack route={CAREER_FAIR_EVENTS_ROUTES.LIST} withLocale />
				</Group>
			</Flex>
			{!careerFairEventData ? (
				<KbNoResultWrapper />
			) : (
				<Stack>
					<CareerFairEventsCard
						key={careerFairEventData._id}
						showDeleteButton={canShowDeleteButton}
						canViewDetails={false}
						redirectToListPage={true}
						careerFairEvent={careerFairEventData}
					/>
					<CareerFairAppliedCandidates careerFairEventData={careerFairEventData} />
				</Stack>
			)}
		</>
	);
};

export default CareerFairEventDetails;

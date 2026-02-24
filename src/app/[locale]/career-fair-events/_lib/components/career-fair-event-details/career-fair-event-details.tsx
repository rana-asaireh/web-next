'use client';

import {Flex, Stack, Text} from '@mantine/core';
import React from 'react';
import {useTranslations} from 'next-intl';
import {ICareerFairEvent} from '@career/_lib/models/career-fair-events.interface';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';
import {CareerFairEventsCard} from '@career/_lib/components/career-fair-events-list/career-fair-events-card';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';
import {KbNoResultWrapper} from '@bloovo/web-core/ui';

const CareerFairEventDetails: React.FC<{careerFairEventData?: ICareerFairEvent}> = ({careerFairEventData}) => {
	const t = useTranslations('career_fair_events');

	return (
		<Stack gap={0}>
			<Flex w="100%" justify="space-between" align="center" mb={{base: 'sm', sm: 'md'}}>
				<Text fw={700} fz={{base: 'md', sm: '18'}} mb={0}>
					{t('career_fair_Event_details')}
				</Text>
				<KbBack route={CAREER_FAIR_EVENTS_ROUTES.LIST} withLocale={true} />
			</Flex>
			{!careerFairEventData ? (
				<KbNoResultWrapper />
			) : (
				<CareerFairEventsCard
					key={careerFairEventData._id}
					showDeleteButton={false}
					canViewDetails={false}
					careerFairEvent={careerFairEventData}
				/>
			)}
		</Stack>
	);
};

export default CareerFairEventDetails;

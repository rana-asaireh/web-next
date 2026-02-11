'use client';

import {Flex, Stack, Text} from '@mantine/core';
import React from 'react';
import {useTranslations} from 'next-intl';
import {ICareerFairEvent} from '@career/_lib/models/career-fair-events.interface';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';
import {CareerFairEventsCard} from '@career/_lib/components/career-fair-events-list/career-fair-events-card';
import CareerFairEventShareModal from '@career/_lib/components/career-fair-events-list/career-fair-event-share-modal';
import CareerFairEventQrModal from '@career/_lib/components/career-fair-events-list/career-fair-event-qr-modal';
import useCareerFairEventShareModal from '@career/_lib/hooks/career-fair-events-list/use-career-fair-event-share-modal';
import useCareerFairEventQrModal from '@career/_lib/hooks/career-fair-events-list/use-career-fair-event-qr-modal';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';
import {KbNoResultWrapper} from '@bloovo/web-core/ui';

const CareerFairEventDetails: React.FC<{careerFairEventData?: ICareerFairEvent}> = ({careerFairEventData}) => {
	const t = useTranslations('career_fair_events');
	const {opened: isShareModalOpened, shareUrl, openShareModal, closeShareModal} = useCareerFairEventShareModal();
	const {opened: isQrModalOpened, qrUrl, openQrModal, closeQrModal} = useCareerFairEventQrModal();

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
				<>
					<CareerFairEventsCard
						key={careerFairEventData._id}
						showDeleteButton={false}
						canViewDetails={false}
						careerFairEvent={careerFairEventData}
						handleShareLinkClick={openShareModal}
						handleQrCodeClick={openQrModal}
					/>
					<CareerFairEventShareModal
						opened={isShareModalOpened}
						shareUrl={shareUrl}
						onClose={closeShareModal}
					/>
					<CareerFairEventQrModal opened={isQrModalOpened} qrUrl={qrUrl} onClose={closeQrModal} />
				</>
			)}
		</Stack>
	);
};

export default CareerFairEventDetails;

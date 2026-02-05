'use client';

import React, {ReactNode} from 'react';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import useCareerFairEventsListFetch from '@career/_lib/hooks/career-fair-events-list/use-career-fair-events-list-fetch';
import {CAREER_FAIR_EVENTS_API_LINKS} from '@career/_lib/constants/apis';
import {CareerFairEventsListHeaderActions} from '@career/_lib/components/career-fair-events-list/career-fair-events-list-header-actions';
import CareerFairEventsListLoading from '@career/_lib/components/career-fair-events-list/career-fair-events-list-loading';
import {CareerFairEventsCard} from '@career/_lib/components/career-fair-events-list/career-fair-events-card';
import {ICareerFairEvent} from '@career/_lib/models/career-fair-events.interface';
import useCareerFairEventActions from '@career/_lib/hooks/career-fair-events-list/use-career-fair-event-actions';
import useCareerFairEventShareModal from '@career/_lib/hooks/career-fair-events-list/use-career-fair-event-share-modal';
import CareerFairEventShareModal from '@career/_lib/components/career-fair-events-list/career-fair-event-share-modal';
import useCareerFairEventQrModal from '@career/_lib/hooks/career-fair-events-list/use-career-fair-event-qr-modal';
import CareerFairEventQrModal from './career-fair-event-qr-modal';

const CareerFairEventsList = (): ReactNode => {
	const {careerFairEventsList, isLoading, error} = useCareerFairEventsListFetch();
	const {onClickCreateButton} = useCareerFairEventActions();
	const {opened: isShareModalOpened, shareUrl, openShareModal, closeShareModal} = useCareerFairEventShareModal();
	const {opened: isQrModalOpened, qrUrl, openQrModal, closeQrModal} = useCareerFairEventQrModal();

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			totalDocs={careerFairEventsList?.docs?.length}
			page={careerFairEventsList?.page}
			pages={careerFairEventsList?.totalPages}
			searchResetConfig={{
				keepQueryParams: ['status'],
				keysToRevalidate: [CAREER_FAIR_EVENTS_API_LINKS.GET_ALL]
			}}
			searchCustomConfigs={{
				customSearchKey: 'query'
			}}
			error={error}
			contentLoading={<CareerFairEventsListLoading />}
			headerSecondaryChildren={<CareerFairEventsListHeaderActions handleCreate={onClickCreateButton} />}
		>
			{!!careerFairEventsList?.docs?.length && (
				<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
					{careerFairEventsList.docs.map((careerFairEvent: ICareerFairEvent) => (
						<CareerFairEventsCard
							key={careerFairEvent._id}
							careerFairEvent={careerFairEvent}
							onShareLinkClick={openShareModal}
							onQrCodeClick={openQrModal}
						/>
					))}
				</SimpleGrid>
			)}
			<CareerFairEventShareModal opened={isShareModalOpened} shareUrl={shareUrl} onClose={closeShareModal} />
			<CareerFairEventQrModal opened={isQrModalOpened} qrUrl={qrUrl} onClose={closeQrModal} />
		</KbPrimaryListLayout>
	);
};

export default CareerFairEventsList;

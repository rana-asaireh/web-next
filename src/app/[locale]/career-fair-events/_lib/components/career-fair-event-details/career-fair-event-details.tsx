'use client';

import {Stack} from '@mantine/core';
import React from 'react';
import {useTranslations} from 'next-intl';
import {ICareerFairEvent} from '@career/_lib/models/career-fair-events.interface';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';
import {CareerFairEventsCard} from '@career/_lib/components/career-fair-events-list/career-fair-events-card';
import CareerFairEventShareModal from '@career/_lib/components/career-fair-events-list/career-fair-event-share-modal';
import CareerFairEventQrModal from '@career/_lib/components/career-fair-events-list/career-fair-event-qr-modal';
import useCareerFairEventShareModal from '@career/_lib/hooks/career-fair-events-list/use-career-fair-event-share-modal';
import useCareerFairEventQrModal from '@career/_lib/hooks/career-fair-events-list/use-career-fair-event-qr-modal';
import useCandidateSearchFetch from '@search/_lib/hooks/use-candidate-fetch';
import CareerFairAppliedCandidates from '@career/_lib/components/career-fair-event-details/career-fair-applied-candidates';
import {useCareerFairEventDetails} from '@career/_lib/hooks/career-fair-event-details/use-career-fair-event-details';
import {useScreen} from '@bloovo/web-core/hooks';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {KbButton, KbNoResultWrapper} from '@bloovo/web-core/ui';

const CareerFairEventDetails: React.FC<{careerFairEventData?: ICareerFairEvent}> = ({careerFairEventData}) => {
	const t = useTranslations('career_fair_events');
	const {opened: isShareModalOpened, shareUrl, openShareModal, closeShareModal} = useCareerFairEventShareModal();
	const {opened: isQrModalOpened, qrUrl, openQrModal, closeQrModal} = useCareerFairEventQrModal();
	const careerFairEventId = careerFairEventData?._id || '';
	const {candidateListData} = useCandidateSearchFetch({
		additionalParams: {
			career_fair_event: careerFairEventId
		}
	});
	const {isDownloadCareerFairReportLoading, handleDownloadCareerFairReport} = useCareerFairEventDetails({
		careerFairEventId,
		jobTitle: careerFairEventData?.job_title || ''
	});
	const {isMediumScreen} = useScreen();

	return (
		<>
			<KbBackWithTitle title={t('career_fair_Event_details')} withBack route={CAREER_FAIR_EVENTS_ROUTES.LIST}>
				<KbButton
					schema={{
						label: t('download_career_fair_report'),
						size: isMediumScreen ? 'sm' : 'md',
						fullWidth: false,
						isDownloadCareerFairReportLoading
					}}
					onClick={handleDownloadCareerFairReport}
				/>
			</KbBackWithTitle>
			{!careerFairEventData ? (
				<KbNoResultWrapper />
			) : (
				<>
					<Stack>
						<CareerFairEventsCard
							key={careerFairEventData._id}
							showDeleteButton={!candidateListData?.docs?.length}
							canViewDetails={false}
							careerFairEvent={careerFairEventData}
							handleShareLinkClick={openShareModal}
							handleQrCodeClick={openQrModal}
						/>
						<CareerFairAppliedCandidates careerFairEventData={careerFairEventData} />
					</Stack>
					<CareerFairEventShareModal
						opened={isShareModalOpened}
						shareUrl={shareUrl}
						onClose={closeShareModal}
					/>
					<CareerFairEventQrModal opened={isQrModalOpened} qrUrl={qrUrl} onClose={closeQrModal} />
				</>
			)}
		</>
	);
};

export default CareerFairEventDetails;

import {IJobCardActionButton} from '@bloovo/web-core/ui';
import CareerFairEventQr from '@career/_lib/components/career-fair-events-list/career-fair-events-card-item-actions/career-fair-event-qr';
import CareerFairEventShare from '@career/_lib/components/career-fair-events-list/career-fair-events-card-item-actions/career-fair-event-share';
import CareerFaiEventViewDetails from '@career/_lib/components/career-fair-events-list/career-fair-events-card-item-actions/career-fair-event-view-details';

export const getCareerFairEventsCardItemActionSchema = ({
	eventId,
	canViewDetails
}: {
	eventId: string;
	canViewDetails?: boolean;
}): IJobCardActionButton[] => {
	return [
		{
			name: 'career-fair-event-qr',
			Component: CareerFairEventQr,
			props: {
				eventId
			}
		},
		{
			name: 'career-fair-event-share',
			Component: CareerFairEventShare,
			props: {
				eventId
			}
		},
		{
			name: 'career-fair-event-view-details',
			Component: CareerFaiEventViewDetails,
			props: {
				eventId,
				canViewDetails
			}
		}
	];
};

import {IJobCardActionButton} from '@core/ui/components/jb-list-primary-card-action-buttons/models/jb-list-primary-card-actions-buttons.interface';
import BulkInviteSuggestedCandidate from '@jobs/_lib/components/action-suggested-candidates-list/bulk-invite-suggested-candidate';

export const getSuggestedCandidateListActionSchema = ({
	jobPost
}: {
	jobPost: string;
}): IJobCardActionButton[] => {
	return [
		{
			name: 'bulk-invite-suggested-candidate',
			Component: BulkInviteSuggestedCandidate,
			props: {jobPost}
		}
	];
};

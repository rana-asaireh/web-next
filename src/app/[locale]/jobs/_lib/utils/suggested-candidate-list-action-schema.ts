import {IJobCardActionButton} from '@bloovo/web-core/ui';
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

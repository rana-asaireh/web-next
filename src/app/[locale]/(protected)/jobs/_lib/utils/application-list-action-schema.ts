import {IJobCardActionButton} from '@bloovo/web-core/ui';
import BulkInviteCandidateSearch from '@search/_lib/components/action-candidates-search-list/bulk-invite-candidate-search';

export const getApplicationListActionSchema = (): IJobCardActionButton[] => {
	return [
		{
			name: 'bulk-invite-applications',
			Component: BulkInviteCandidateSearch,
			props: {candidateSourceToApplyInvite: 'jobApplication'}
		}
	];
};

import {IJobCardActionButton} from '@bloovo/web-core/ui';
import BulkInviteCandidateSearch from '@search/_lib/components/action-candidates-search-list/bulk-invite-candidate-search';

export const getCandidateSearchListActionSchema =
	(): IJobCardActionButton[] => {
		return [
			{
				name: 'bulk-invite-candidate-search',
				Component: BulkInviteCandidateSearch
			}
		];
	};

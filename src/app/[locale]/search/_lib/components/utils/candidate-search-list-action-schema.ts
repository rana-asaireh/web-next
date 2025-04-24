import {IJobCardActionButton} from '@core/ui/components/jb-list-primary-card-action-buttons/models/jb-list-primary-card-actions-buttons.interface';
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

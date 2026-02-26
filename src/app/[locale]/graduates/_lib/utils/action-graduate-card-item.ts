import {IJobCardActionButton} from '@bloovo/web-core/ui';
import UnlinkCandidateWithCompany from '@graduates/_lib/components/graduate-search-list/action-graduate-card-item/unlink-candidate-with-company';
import LinkCandidateWithCompany from '@graduates/_lib/components/graduate-search-list/action-graduate-card-item/link-candidate-with-company';

export const getGraduateCardItemActionSchema = (): IJobCardActionButton[] => {
	return [
		{
			name: 'unlink-candidate-with-Company',
			Component: UnlinkCandidateWithCompany
		},
		{
			name: 'link-candidate-with-Company',
			Component: LinkCandidateWithCompany
		}
	];
};

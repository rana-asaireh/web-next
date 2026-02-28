import {IJobCardActionButton} from '@bloovo/web-core/ui';
import UnlinkCandidateWithCompany from '@graduates/_lib/components/graduate-search-list/graduate-card-item-actions/unlink-candidate-with-company';
import LinkCandidateWithCompany from '@graduates/_lib/components/graduate-search-list/graduate-card-item-actions/link-candidate-with-company';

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

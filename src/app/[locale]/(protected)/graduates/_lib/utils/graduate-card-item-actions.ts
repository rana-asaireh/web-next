import {IJobCardActionButton} from '@bloovo/web-core/ui';
import UnlinkCandidateWithCompany from '@graduates/_lib/components/graduate-search-list/graduate-card-item-actions/unlink-candidate-with-company';
import LinkCandidateWithCompany from '@graduates/_lib/components/graduate-search-list/graduate-card-item-actions/link-candidate-with-company';
import {ILinkedCompany} from '@graduates/_lib/models/graduate-search-list.interface';

export const getGraduateCardItemActionSchema = ({
	candidateId,
	linkedCompany
}: {
	candidateId: string;
	linkedCompany?: ILinkedCompany;
}): IJobCardActionButton[] => {
	return [
		...(linkedCompany
			? [
					{
						name: 'unlink-candidate-with-company',
						Component: UnlinkCandidateWithCompany,
						props: {candidateId}
					}
				]
			: []),

		...(!linkedCompany
			? [
					{
						name: 'link-candidate-with-company',
						Component: LinkCandidateWithCompany,
						props: {candidateId}
					}
				]
			: [])
	];
};

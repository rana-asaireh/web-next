import {IJobCardActionButton} from '@/core/ui/components/jb-list-primary-card-action-buttons/models/jb-list-primary-card-actions-buttons.interface';
import InviteCandidateToJob from '@jobs/_lib/components/card-actions/invite-candidate-to-job';

export const getJobseekerProfileActionsSchema = ({
	candidateId
}: {
	candidateId: string;
}): IJobCardActionButton[] => {
	return [
		{
			name: 'invite-candidates',

			Component: InviteCandidateToJob,
			props: {candidateId}
		}
	];
};

import {IJobCardActionButton} from '@bloovo/web-core/ui';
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

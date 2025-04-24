import ViewCvCardAction from '@jobs/_lib/components/card-actions/view-cv-card-action';
import {IJobCardActionButton} from '@/core/ui/components/jb-list-primary-card-action-buttons/models/jb-list-primary-card-actions-buttons.interface';
import InviteCandidateToJob from '@jobs/_lib/components/card-actions/invite-candidate-to-job';
import ViewProfileVideoActionCard from '@jobs/_lib/components/card-actions/view-profile-video-card-action';
import DownloadProfile from '@jobs/_lib/components/card-actions/download-profile';

export const CandidateSearchActionsCardSchema = ({
	candidateId,
	cvId,
	videoProfileId
}: {
	candidateId: string;
	cvId?: string;
	videoProfileId?: string;
}): IJobCardActionButton[] => {
	return [
		{
			name: 'show-video-profile',
			Component: ViewProfileVideoActionCard,
			props: {
				videoProfileId
			}
		},
		{
			name: 'show-cv',
			Component: ViewCvCardAction,
			props: {
				cv: cvId
			}
		},
		{
			name: 'download-profile',
			Component: DownloadProfile,
			props: {
				candidateId
			}
		},
		{
			name: 'invite-candidates',
			Component: InviteCandidateToJob,
			props: {candidateId}
		}
	];
};

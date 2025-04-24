import {IJobCardActionButton} from '@core/ui/components/jb-list-primary-card-action-buttons/models/jb-list-primary-card-actions-buttons.interface';
import InviteSuggestedCandidates from '@jobs/_lib/components/card-actions/invite-suggested-candidates';
import ViewCvCardAction from '@jobs/_lib/components/card-actions/view-cv-card-action';
import ViewProfileVideoActionCard from '@jobs/_lib/components/card-actions/view-profile-video-card-action';

export const SuggestedActionsCardSchema = ({
	candidateId,
	jobPost,
	cvId,
	videoProfileId
}: {
	candidateId: string;
	jobPost: string;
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
			name: 'invite-suggested-candidates',
			Component: () => (
				<InviteSuggestedCandidates
					SuggestedCandidateData={{jobseeker: candidateId, jobPost}}
				/>
			)
		}
	];
};

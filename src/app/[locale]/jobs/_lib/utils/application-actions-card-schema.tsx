import InviteCandidateToJob from '@jobs/_lib/components/card-actions/invite-candidate-to-job';
import ViewCvCardAction from '@jobs/_lib/components/card-actions/view-cv-card-action';
import MoveToStage from '@jobs/_lib/components/card-actions/move-to-stage';
import {IApplicationActionsCardSchema} from '@jobs/_lib/models/job-applications';
import ViewProfileVideoActionCard from '@jobs/_lib/components/card-actions/view-profile-video-card-action';
import ViewDocumentsList from '@jobs/_lib/components/card-actions/view-documents-list';
import RateApplication from '@jobs/_lib/components/card-actions/rate-application';
import DownloadProfile from '@jobs/_lib/components/card-actions/download-profile';
import {IJobCardActionButton} from '@bloovo/web-core/ui';
import ResendPassword from '@jobs/_lib/components/card-actions/resend-password';

export const getApplicationActionsCardSchema = ({
	candidateId,
	jobPostId,
	cvId,
	applicationId,
	currentStage,
	videoProfileId,
	deletedJobseeker,
	isPasswordUpdated
}: IApplicationActionsCardSchema): IJobCardActionButton[] => {
	const cardActionItems = [
		{
			name: 'move-to-unsuccessful-stage',
			Component: MoveToStage,
			props: {
				applicationId,
				currentStage,
				isUnsuccessful: true
			},
			hideOnDeletedUser: true
		},
		{
			name: 'move-application-to-next-stage',
			Component: MoveToStage,
			props: {applicationId, currentStage},
			hideOnDeletedUser: true
		},
		{
			name: 'documents-list',
			Component: ViewDocumentsList,
			props: {
				applicationId
			},
			hideOnDeletedUser: false
		},
		{
			name: 'rate-application',
			Component: RateApplication,
			props: {applicationId},
			hideOnDeletedUser: true
		},
		{
			name: 'show-video-profile',
			Component: ViewProfileVideoActionCard,
			props: {
				videoProfileId
			},
			hideOnDeletedUser: false
		},
		{
			name: 'resend-password',
			Component: ResendPassword,
			isVisible: !isPasswordUpdated,
			props: {
				jobPostId,
				jobseekerId: candidateId
			},
			hideOnDeletedUser: true
		},
		{
			name: 'show-cv',
			Component: ViewCvCardAction,
			props: {
				cv: cvId
			},
			hideOnDeletedUser: false
		},
		{
			name: 'download-profile',
			Component: DownloadProfile,
			props: {
				candidateId
			},
			hideOnDeletedUser: true
		},
		{
			name: 'invite-candidates-to-apply',
			Component: InviteCandidateToJob,
			props: {candidateId},
			hideOnDeletedUser: true
		}
	];

	return cardActionItems.filter((item) => {
		const isVisible = item.isVisible ?? true;

		return !(deletedJobseeker && item.hideOnDeletedUser) && isVisible;
	});
};

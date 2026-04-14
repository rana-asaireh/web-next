import {AssessmentStatus} from '@users/_lib/models/applicant-data.enum';

export const getStatus = ({
	status
}: {
	status?: AssessmentStatus;
}): {
	isInProgress: boolean;
	isIncomplete: boolean;
	isNotStarted: boolean;
	isInvited: boolean;
	isSubmitted: boolean;
} => {
	const isInProgress = status === AssessmentStatus.IN_PROGRESS;
	const isIncomplete = status === AssessmentStatus.INCOMPLETE;
	const isNotStarted = status === AssessmentStatus.NOT_STARTED;
	const isInvited = status === AssessmentStatus.INVITED;
	const isSubmitted = status === AssessmentStatus.SUBMITTED;

	return {
		isInProgress,
		isIncomplete,
		isNotStarted,
		isInvited,
		isSubmitted
	};
};

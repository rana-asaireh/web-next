import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import React from 'react';

export interface IInviteCandidateToAssessmentModal {
	openInviteAssessmentModal: boolean;
	error: Errors | null;
	isLoading: boolean;
	setOpenInviteAssessmentModal: React.Dispatch<React.SetStateAction<boolean>>;
	getModalTitle: ({
		isCandidateInvited
	}: {
		isCandidateInvited: boolean;
	}) => string;
	getModalBodyMessage: ({
		isCandidateInvited
	}: {
		isCandidateInvited: boolean;
	}) => string;
	inviteToAssessment: ({
		jobSeekerId,
		revalidateApplicantData,
		t
	}: {
		jobSeekerId: string;
		revalidateApplicantData: ({applicantId}: {applicantId: string}) => void;
		t: ITranslateFunction;
	}) => Promise<void>;
}

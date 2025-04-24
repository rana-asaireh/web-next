import {Errors} from '@core/models/error.class';
import React from 'react';
import {ITranslateFunction} from '@core/models/translation.interface';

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

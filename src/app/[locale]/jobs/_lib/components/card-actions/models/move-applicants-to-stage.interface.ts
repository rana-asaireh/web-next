import {IJobDoc} from '@jobs/_lib/models/job-doc';
import {IStage} from '@jobs/_lib/models/stages.interface';

export interface ITheStageToMoveInto {
	nextStage: IApplicantStageData;
	unsuccessfulStage: IApplicantStageData;
}

export interface IApplicantStageData {
	name: string;
	_id?: string;
}

export interface IHandleSubmitMoveToApplicantsStage {
	stageId?: string;
	notifyCandidate: boolean;
}

export interface IRevalidateMoveToApplicantsStage {
	applicationId: string;
	stageId?: string;
	jobPost: IJobDoc | null;
}

export interface IMoveToApplicantsStage {
	applicationId?: string;
	currentStage?: IStage;
	isUnsuccessful?: boolean;
}

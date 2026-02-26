import {Errors} from '@bloovo/web-core/models';
import {IElasticResponse, ITranslatedEntity} from '@bloovo/web-core/ui';
import {ISkill} from '@jobs/_lib/models/job-doc';
import {CandidateCompanyActionType} from '@graduates/_lib/models/candidate-company-action.type';
import {IBaseCandidateInfo} from '@users/_lib/models/user.interface';

export interface ILinkCandidateWithCompany {
	note?: string;
	company: string;
}

export interface IUseCandidateCompanyAction {
	handleSubmit: ({
		type,
		payload
	}: {
		type: CandidateCompanyActionType;
		payload?: ILinkCandidateWithCompany;
	}) => Promise<void>;
}

export interface IUseGraduateSearchList {
	graduateSearchListData: IGraduateCandidates | undefined;
	errorGraduateSearchList?: Errors | null;
	isGraduateSearchListLoading: boolean;
}
export interface IGraduateCandidates extends IElasticResponse {
	docs: IGraduateCandidate[];
}

export interface IGraduateCandidate extends IBaseCandidateInfo {
	_id: string;
	created_at: string;
	nationality?: ITranslatedEntity;
	profile_picture?: string;
	highest_education: ITranslatedEntity;
	skills: ISkill[];
}

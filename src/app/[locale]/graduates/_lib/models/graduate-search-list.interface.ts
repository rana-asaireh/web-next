import {Errors} from '@bloovo/web-core/models';
import {IElasticResponse} from '@bloovo/web-core/ui';
import {CandidateCompanyActionType} from '@graduates/_lib/models/candidate-company-action.type';
import {ICandidateItem} from '@users/_lib/models/user.interface';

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

export type IGraduateCandidate = ICandidateItem;

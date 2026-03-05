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
	isLoading: boolean;
}

export interface IUseGraduateSearchList {
	graduateSearchListData: IGraduateCandidates | undefined;
	errorGraduateSearchList?: Errors | null;
	isGraduateSearchListLoading: boolean;
}
export interface IGraduateCandidates extends IElasticResponse {
	docs: IGraduateCandidate[];
}

export interface IGraduateCandidate {
	_id: string;
	jobseeker: ICandidateItem;
	linked_company?: ILinkedCompany;
}
export interface ILinkedCompany {
	company: {
		_id: string;
		company_name: string;
		type: string;
	};
	note?: string;
}

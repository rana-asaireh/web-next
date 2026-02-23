import {Errors} from '@bloovo/web-core/models';
import {IElasticResponse, ITranslatedEntity} from '@bloovo/web-core/ui';
import {ISkill} from '@jobs/_lib/models/job-doc';
import {CandidateCompanyActionType} from '@graduates/_lib/models/candidate-company-action.type';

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
export interface IGraduateCandidate {
	_id: string;
	jssi?: string;
	completed: boolean;
	full_name: string;
	created_at: string;
	job_by_title?: string;
	nationality?: ITranslatedEntity;
	profile_picture?: string;
	is_internal?: boolean;
	uploaded_by: UploadedBy;
	last_login_date: string;
	highest_education: ITranslatedEntity;
	company: string;
	current_country_of_residence: ITranslatedEntity;
	current_city_of_residence: ITranslatedEntity;
	skills: ISkill[];
}
export interface UploadedBy {
	user: string;
	at: Date;
	name: string;
	from: string;
	source: string;
}

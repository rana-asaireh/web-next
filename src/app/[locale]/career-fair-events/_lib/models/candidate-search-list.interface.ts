import {Errors} from '@bloovo/web-core/models';
import {IElasticResponse, ITranslatedEntity} from '@bloovo/web-core/ui';

export interface IUseCandidateListFetch {
	candidateListData: JobSeekers | undefined;
	isCandidateListLoading: boolean;
	errorCandidateList?: Errors | null;
	queryString?: string;
	canShowDeleteButton: boolean;
}
export interface JobSeekers extends IElasticResponse {
	docs: JobSeeker[];
}
export interface JobSeeker {
	_id: string;
	completed: boolean;
	full_name: string;
	created_at: string;
	email: string;
	mobile_number?: string;
	gender?: ITranslatedEntity;
	nationality?: ITranslatedEntity;
	experience_level?: ITranslatedEntity;
	career_fair_events?: CareerFairEvents[];
	profile_picture?: string;
}
export interface CareerFairEvents {
	_id?: string;
	career_fair_event?: string;
	field_of_study?: ITranslatedEntity;
}

import {IElasticResponse, ITranslatedEntity} from '@bloovo/web-core/ui';
import {ICandidateItem} from '@users/_lib/models/user.interface';
import {Errors} from '@bloovo/web-core/models';
import {ICurrency} from '@settings/_lib/models/website-settings.interface';
import {ISkill} from '@jobs/_lib/models/job-doc';

export interface IUseCandidateSearchList {
	candidatesSearchListData: ICandidatesSearchResult | undefined;
	errorCandidatesSearchList?: Errors | null;
	isCandidatesSearchListLoading: boolean;
}

export interface ICandidatesSearchResult extends IElasticResponse {
	docs: ICandidateSearchDoc[];
}

export interface ICandidateSearchDoc {
	_id: string;
	jobseeker: ICandidateItem;
	created_at: string;
	nationality?: ITranslatedEntity;
	years_of_experience: string;
	preferred_currency?: ICurrency;
	expected_monthly_salary: number;
	expected_monthly_salary_to_sys_currency: number;
	profile_picture?: string;
	highest_education: ITranslatedEntity;
	skills: ISkill[];
	last_login_date?: string;
}

import {UseFormReturn} from 'react-hook-form';
import {InputSchema} from '@bloovo/web-core/ui';
import {Errors} from '@bloovo/web-core/models';
import {IElasticResponse, ITranslatedEntity} from '@bloovo/web-core/ui';
import {ISkill} from '@jobs/_lib/models/job-doc';

export interface ILinkCandidateWithCompany {
	note?: string;
	company: string;
}

export interface IUseUnlinkCandidateWithCompany {
	handleSubmit: () => Promise<void>;
}
export interface IUseLinkCandidateWithCompany {
	handleSubmit: (args: {payload: ILinkCandidateWithCompany}) => Promise<void>;
	methods: UseFormReturn<ILinkCandidateWithCompany>;
	graduateSearchCardActionsSchema: InputSchema[];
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

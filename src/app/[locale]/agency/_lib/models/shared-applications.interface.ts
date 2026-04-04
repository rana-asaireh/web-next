import {IBaseLookup} from '@settings/_lib/models/lookups.interface';
import {IStage} from '@jobs/_lib/models/stages.interface';
import {
	IStageAction as IBaseStageAction,
	IStageActionList as IBaseStageActionList
} from '@jobs/_lib/models/application-stages.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IElasticResponse} from '@bloovo/web-core/ui';

/**
 * Job seeker interface for agency shared applications (snake_case API response format).
 * Contains minimal fields needed for applications list.
 */
export interface IAgencyJobSeeker {
	_id: string;
	first_name: string;
	last_name: string;
	full_name?: string;
	email: string;
	mobile_number?: string;
	profile_picture?: string;
	nationality?: IBaseLookup;
	current_country_of_residence?: IBaseLookup;
	current_city_of_residence?: IBaseLookup;
	gender?: IBaseLookup;
	highest_education?: IBaseLookup;
	years_of_experience?: number;
	job_title?: string;
	jssi?: string;
	original_registration_form?: {
		name: string;
		_id: string;
	};
	total_rating: number;
	completed: boolean;
}
/**
 * Job post interface for agency shared applications (snake_case API response format).
 * Contains minimal fields needed for applications list.
 */
export interface IAgencyJobPost {
	_id: string;
	title: string;
	stages_clone?: IStage[];
	extra_details?: {
		job_country?: IBaseLookup;
		job_city?: IBaseLookup[];
	};
}
/**
 * Stage action list item - Re-export with partial fields for agency context
 */
export interface IStageActionList extends Pick<IBaseStageActionList, '_id' | 'name'> {
	document?: boolean;
}
/**
 * Stage action interface - Re-export with partial fields for agency context
 */
export interface IStageAction extends Pick<IBaseStageAction, '_id' | 'name'> {
	list?: IStageActionList[];
}
/**
 * Current stage of an applicant
 */
export interface ICurrentStage {
	_id: string;
	stage: IStage;
	stage_clone?: IStage;
	actions?: IStageAction[];
	by?: string;
	at?: string;
}
/**
 * Shared with agency details
 */
export interface ISharedWithAgency {
	agency: string;
	name: string;
	shared_stage: string;
	at: string;
}
/**
 * Agency applicant interface - represents a job application shared with agency.
 * Uses snake_case properties to match API response format.
 */
export interface IAgencyApplicant {
	_id: string;
	jobseeker: IAgencyJobSeeker;
	job_post: IAgencyJobPost;
	current_stage: ICurrentStage;
	shared_with?: ISharedWithAgency;
	created_at: string;
	uploaded_by: {
		at: string;
		from: string;
	};
	registration_form: {
		name: string;
	};
	deleted?: boolean;
	application_reference_id?: string;
	uploaded_by_agency: {
		at: string;
	};
	created_by: {
		name: string;
	};
}

/**
 * Props for agency applications list item component
 */
export interface IAgencyApplicationsListItemProps {
	applicant: IAgencyApplicant;
	fromUploadedJobApplications?: boolean;
}
export interface IAgencyApplicationsListItemDataProps {
	jssi?: string;
	application_reference_id?: string;
	full_name?: string;
	at?: string;
	from?: string;
	original_registration_form?: string;
	current_stage?: string;
	t: ITranslateFunction;
	location?: string;
}
export interface IAgencyApplicationsListItemDataReturns {
	label?: string;
	value?: string;
	valuePrefix?: string;
	valueColor?: string;
	valueTextTransform?: string;
	fontSize?: string;
	fw?: number;
	name?: string;
}
/**
 * Formatted agency applicants list
 */
export interface IAgencyApplicants extends IElasticResponse {
	docs: IAgencyApplicant[];
}

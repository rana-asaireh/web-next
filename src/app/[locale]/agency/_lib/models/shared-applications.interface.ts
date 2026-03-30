import {IElasticResponse} from '@bloovo/web-core/ui';
import {IBaseLookup} from '@settings/_lib/models/lookups.interface';

/**
 * Stage interface for application hiring process
 */
export interface IStage {
	_id: string;
	name: string;
	fixed_name?: string;
	order: number;
	fixed?: boolean;
	final_stage?: boolean;
	skippable?: boolean;
	deletable?: boolean;
	actions?: IStageAction[];
}

/**
 * Stage action interface
 */
export interface IStageAction {
	_id: string;
	name: string;
	list?: IStageActionList[];
}

/**
 * Stage action list item
 */
export interface IStageActionList {
	_id: string;
	name: string;
	document?: boolean;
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
 * Job seeker interface - minimal fields needed for applications list
 */
export interface IJobSeeker {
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
}

/**
 * Job post interface - minimal fields needed for applications list
 */
export interface IJobPost {
	_id: string;
	title: string;
	stages_clone?: IStage[];
	extra_details?: {
		job_country?: IBaseLookup;
		job_city?: IBaseLookup[];
	};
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
export interface IAgencyApplicationsListItemProps {
	applicant: IApplicant;
}
/**
 * Applicant interface - represents a job application
 */
export interface IApplicant {
	_id: string;
	jobseeker: IJobSeeker;
	job_post: IJobPost;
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
}

/**
 * Formatted applicant docs list
 */
export interface IApplicants {
	docs: IApplicant[];
	totalDocs?: number;
	page?: number;
	totalPages?: number;
	limit?: number;
}

/**
 * Elastic response for applicants
 */
export interface IApplicantsElasticResponse extends IElasticResponse {
	docs: IApplicant[];
}

/**
 * Props for agency applications list component
 */
export interface IAgencyApplicationsListItemsProps {
	agencyId: string;
}

/**
 * Return type for useAgencyApplicationsList hook
 */
export interface IUseAgencyApplicationsListReturn {
	applicationList: IApplicants | undefined;
	isLoading: boolean;
	page: number;
	totalPages: number;
}

/**
 * Props for useAgencyApplicationsList hook
 */
export interface IUseAgencyApplicationsListProps {
	agencyId: string;
}

import {IElasticResponse, ITranslations, InputSchema, ValuesTypes} from '@bloovo/web-core/ui';

export interface IApplicationStage {
	_id: string;
	name: string;
	fixed: boolean;
	fixed_name?: string;
	order: number;
	count?: number;
	translations?: ITranslations;
	actions?: IStageAction[];
	action_categories?: unknown[];
	categories?: IActionCategory[];
	skippable?: boolean;
	inform_candidate_to_resign?: boolean;
	deletable?: boolean;
	applications_count?: number;
	deleted?: boolean;
	final_stage?: boolean;
	joining_date_required?: boolean;
	with_routing_doc?: boolean;
	candidate_signature_required?: boolean;
	final_approver_signature_required?: boolean;
	on_site_candidate_signature?: boolean;
	initial_signature?: boolean;
	cc_stakeholders?: boolean;
	bcc_stakeholders?: boolean;
	allowed_joining_days?: number[];
	clickable?: boolean;
	salary_scale_approvers?: boolean;
	skip_candidate_action?: boolean;
	all_approvers_signature_required?: boolean;
	number_of_last_approvers_signature_required?: number;
	salary_to_be_offered?: boolean;
	custom_emails?: ICustomEmail[];
	cc_stakeholders_roles?: string[];
	bcc_stakeholders_roles?: string[];
	cc_stakeholders_emails?: string[];
	bcc_stakeholders_emails?: string[];
	cc_stakeholders_on_reject?: boolean;
	weighted_form_fields?: IWeightedFormField[];
	stage_template?: IStageTemplate;
	total_job_applications?: number;
}

export interface IStageAction {
	_id: string;
	name: string;
	list: IStageActionList[];
	data: {
		name: string;
		value: string;
	}[];
	created_at?: Date;
	updated_at?: Date;
	translations?: ITranslations;
}

export interface IStageActionList {
	_id: string;
	name: string;
	document: boolean;
	details: unknown[];
}

export interface IActionCategory {
	_id: string;
	name: string;
	check_list?: ICheckListItem[];
	stage: string;
	created_at?: Date;
	updated_at?: Date;
	order?: number;
}

export interface ICheckListItem {
	_id: string;
	name: string;
	incharge: string[];
	incharge_levels: IInchargeLevels[];
	allowed_first_level_approvers: string[];
	document: boolean;
	two_way_upload: boolean;
	required_field: boolean;
	available_for_job_seeker: boolean;
	details: unknown[];
	deleted?: boolean;
	is_multi_levels_approvers: boolean;
	is_multi_levels_incharge: boolean;
	order: number;
	custom_emails?: ICustomEmail[];
	is_exportable?: boolean;
	is_sensitive_data?: boolean;
	cc_stakeholders: boolean;
	cc_stakeholders_roles: string[];
	cc_stakeholders_emails: string[];
	bcc_stakeholders: boolean;
	bcc_stakeholders_roles: string[];
	bcc_stakeholders_emails: string[];
	request_on_demand?: boolean;
	use_as_variable?: boolean;
	assign_incharge_during_hiring_process?: boolean;
	maximum_number_of_references?: number;
	accepted_upload_types?: string[];
}

export interface IInchargeLevels {
	order?: number;
	incharge: string[];
	incharge_officers: string[];
	status?: string;
}

export interface ICustomEmail {
	action: string;
	send_to: string;
	email_list?: {email: string[]; level?: number}[];
}

export interface IStageTemplate {
	_id?: string;
	name: string;
	translations: ITranslations;
	deleted?: boolean;
	created_at?: string;
}

export interface IStageTemplateList extends IElasticResponse {
	docs: IStageTemplate[];
}

export interface IStagesList extends IElasticResponse {
	docs: IApplicationStage[];
}

export interface IWeightedFormField {
	weight: number;
	auto_calculated?: boolean;
	translations?: ITranslations;
	fieldLabel?: string;
	name?: string;
	value?: number;
	_id?: string;
	criteria_id?: string;
	criteria_fields?: ICriteriaField[];
	editable?: boolean;
}

export interface ICriteriaField {
	id: string;
	point: string;
}

export interface IStageDto {
	name: string;
	translations: ITranslations;
	skippable: boolean;
	inform_candidate_to_resign: boolean;
	final_stage: boolean;
	joining_date_required: boolean;
	with_routing_doc: boolean;
	candidate_signature_required: boolean;
	initial_signature: boolean;
	final_approver_signature_required: boolean;
	action: string;
	on_site_candidate_signature: boolean;
	order: number;
	cc_stakeholders: boolean;
	bcc_stakeholders: boolean;
	cc_stakeholders_on_reject: boolean;
	allowed_joining_days: number[];
	stage_template?: string;
	offer_letters: string[];
	salary_scale_approvers: boolean;
	skip_candidate_action: boolean;
	all_approvers_signature_required: boolean;
	number_of_last_approvers_signature_required: number;
	salary_to_be_offered: boolean;
	custom_emails?: ICustomEmail[];
	is_exportable: boolean;
	cc_stakeholders_emails: string[];
	cc_stakeholders_roles: string[];
	bcc_stakeholders_emails: string[];
	bcc_stakeholders_roles: string[];
	weighted_form_fields?: IWeightedFormField[];
}

export interface IApplicationStagesProps {
	schema?: InputSchema[];
}

export interface IUseApplicationStagesReturn {
	stageTemplatesSchema: InputSchema;
	stageCloneSchema: InputSchema;
	onTemplateChange: (params: {inputValue?: ValuesTypes}) => void;
	onStagesCloneChange: (params: {inputValue?: ValuesTypes}) => void;
}

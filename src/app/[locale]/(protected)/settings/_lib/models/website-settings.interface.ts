import {ITranslations} from '@bloovo/web-core/ui';
import {ISubscriptionExpiry} from '@system-admin/_lib/models/subscription-expiry.interface';

export const ENABLE_SHARE_WITH_CLIENT_KEY = 'share_with_client';

export interface IDropdownListItem {
	_id: string;
	name: string;
	value?: string;
	iso_code?: string;
}

export interface IActiveService {
	enabled: boolean;
	[key: string]: string | boolean;
}

export interface IMicrosoftSettingsRequiredFields {
	client_id?: string;
	scope?: string;
}

export interface IMicrosoftSettings {
	enabled: boolean;
	required_fields?: IMicrosoftSettingsRequiredFields;
	[key: string]: string | boolean | IMicrosoftSettingsRequiredFields | undefined;
}

export interface IServiceProvider {
	enabled: boolean;
	required_fields: {
		[key: string]: string | boolean;
	};
}

export interface ICurrency {
	_id: string;
	name: string;
	symbol: string;
	abbreviation: string;
	translations: ITranslations;
}

export interface ISocialMediaSettings {
	[key: string]: string;
}

export interface IOnlineMeetingOption {
	[key: string]: string | boolean;
}

export interface IUserEmail {
	_id: string;
	email: string;
}

export interface ITranslationDropdownValue {
	[key: string]: string;
}

export interface ILogoTheme {
	logo: string;
	translations: ITranslationDropdownValue;
}

export interface IMaintenanceDetailsMessage {
	AR: string;
	EN: string;
}

export interface IMaintenanceDetails {
	message: IMaintenanceDetailsMessage;
}

export interface IWebsiteSettingsDefaultValues {
	_id: string;
	job_post_country_of_residence?: IDropdownListItem;
	job_post_nationality?: IDropdownListItem;
	job_post_sector?: IDropdownListItem;
	jobseeker_country_of_residence?: IDropdownListItem;
	jobseeker_nationality?: IDropdownListItem;
	jobseeker_sector?: IDropdownListItem;
	job_post_city?: IDropdownListItem;
	job_post_visa_status?: IDropdownListItem;
	interview_time_zone?: IDropdownListItem;
	job_post_minimum_education?: IDropdownListItem;
	job_post_job_type?: IDropdownListItem;
	job_seeker_preferred_currency: ICurrency;
}

export type IWebsiteSettingsTranslationsFields = {
	[key in string]: {company_name: string};
};

export interface ICompanyBrandingSettings {
	company_name: string;
	company_website: string;
	logo: ILogoTheme;
	primary_color: string;
	secondary_color: string;
	heading_color: string;
	text_color: string;
	favicon: string;
	logo_redirect_url: string;
	enable_logo_redirect: boolean;
	translations: IWebsiteSettingsTranslationsFields;
	social_media: ISocialMediaSettings;
}

export interface ILandingPageScriptsSettings {
	head_scripts?: string;
	body_scripts?: string;
}

export interface ISeoSettings {
	main_site_title?: string;
	site_description?: string;
	site_keywords?: string[];
	default_social_sharing_image?: string;
}

export interface ICommunicationSettings {
	sms_api_sid: string;
	sms_api_username: string;
	custom_email_enabled: boolean;
	on_hold_email_enabled: boolean;
	enable_auto_bcc_recruiters_on_candidate_emails: boolean;
}

export interface ISecuritySettings {
	company_domain: string[];
	user_domain_restriction: string[];
	fake_emails_restriction: string[];
	multi_factor_authentication: boolean;
	limited_sessions: boolean;
	password_life_time: number;
	password_history: number;
	password_life_time_excluded_users: {user: IUserEmail}[];
	session_excluded_users: {user: IUserEmail}[];
	password_life_time_enabled: boolean;
	enable_multi_factor_authentication_through_email: boolean;
	multi_factor_authentication_excluded_users: {
		user: {_id: string; email: string};
	}[];
	token_expiry_time: number;
	token_refresh_enabled: boolean;
	company_url_allow_list: string[];
	separate_users_login_enabled: boolean;
	switch_to_cloudflare_recaptcha: boolean;
	sso_enabled: boolean;
	enable_banned_candidate_screen: boolean;
}

export interface IRecruitmentProcessSettings {
	job_approval: boolean;
	add_job: boolean;
	job_post_visibility: string;
	can_assign_recruiter: boolean;
	can_apply_candidate_to_job: boolean;
	prevent_candidate_from_apply_more_than_job: boolean;
	can_recruiter_accept_interview: boolean;
	template_job_code_immutable: boolean;
	acceptance_reason_required: boolean;
	profile_action_automated: boolean;
	allow_move_to_previous_stage: boolean;
	suggest_interview_date: boolean;
	interview_evaluation_approval_enabled: boolean;
	evaluation_form_refill_enabled: boolean;
	stage_templates_enabled: boolean;
	can_fill_evaluation_before_time: boolean;
	evaluation_form_score: number;
	hide_salary_scale: boolean;
	enable_salary_range: boolean;
	allow_skip_evaluation_question: boolean;
	notify_candidate: boolean;
	number_of_vacancies: number;
	edit_job_on_publish: boolean;
	notify_candidate_once_moved: boolean;
	hide_comment_section_in_evaluation_form: boolean;
	enable_contract_type: boolean;
	comment_on_request_job: boolean;
	edit_job_on_request: boolean;
	must_view_profile_before_action: boolean;
	number_of_decimals_digits_for_benefits: number;
	enable_line_score_evaluation_form: boolean;
	matching_score_enabled: boolean;
	show_applications_by_hiring_manager: boolean;
	hiring_manager_suggesting_job: boolean;
	enable_salary_percentage_calculation: boolean;
	enable_onsite_offer_invitation: boolean;
	prevent_adding_job_without_recruiter: boolean;
	hide_evaluation_question_weight: boolean;
	form_builder_email_trigger: boolean;
	hide_job_request_action: boolean;
	approver_cycle_for_offer_requisition: boolean;
	job_vacancy_approver_cycle_enabled: boolean;
	automatic_parsing_cv_enabled: boolean;
	enable_offer_expiration_date: boolean;
	vacancy_based_success_stage_restriction_enabled: boolean;
	enable_salary_scale_on_shortlist_candidate: boolean;
	weighted_form_enabled: boolean;
	checklist_composite_field_logic_enabled: boolean;
	enable_print_interview_details: boolean;
	allow_hiring_managers_group_as_interviewers: boolean;
}

export interface IJobSeekerSettings {
	show_national_id?: boolean;
	job_seeker_can_see_stages: boolean;
	job_seeker_can_see_current_process_stage: boolean;
	hidden_fields: string[];
	national_id_length: number;
	job_seeker_can_update_joining_date: boolean;
	job_seeker_can_reschedule_interview: boolean;
	ability_to_show_is_ex_employee: boolean;
	upload_cv_years_of_experience_required: boolean;
	upload_cv_educational_qualification_required: boolean;
	upload_cv_expected_salary_percentage_range_enabled: boolean;
	login_and_signup_section_visibility: boolean;
	jobseeker_view_enabled: boolean;
	enable_jobseeker_view_as_internal: boolean;
	internal_candidates_as_admin_users: boolean;
	hide_jobs_filter_from_candidate_side: boolean;
	hide_jobs_from_candidate_side: boolean;
	show_job_suggestions: boolean;
	hide_my_jobs_from_candidate_side: boolean;
	show_unconfirmed_candidates: boolean;
	show_referred_candidates_from_candidate_side: boolean;
	enable_automatic_years_of_experience_calculation: boolean;
	enable_interviewer_suggested_dates: boolean;
	enable_automatic_detection_timezone: boolean;
	picture_size: string;
	maximum_cv_upload_size: string;
	hide_jobs_status_from_candidate_side: boolean;
	registration_form_categories_enabled: boolean;
	show_national_security_id: boolean;
	show_residency_id: boolean;
	enable_candidate_suggested_interview_dates: boolean;
	enable_cv_confirmation_on_apply: boolean;
}

export interface IIntegrationsSettings {
	zoom_api_key: string;
	zoom_api_secret: string;
	msteams_settings: IActiveService;
	sso_settings: IActiveService;
	bayanati_settings?: {enabled: boolean};
	online_meeting: IOnlineMeetingOption;
	zoom_settings: IActiveService;
	microsoft_settings: IMicrosoftSettings;
	uae_pass_settings?: IServiceProvider;
	inviews_settings: IActiveService;
	webex_settings: IActiveService;
	google_api_key: string;
	google_api_link: string;
	linkedin_job_posting_settings: IActiveService;
	google_meet_settings: IActiveService;
	outlook_provider_url: string;
	sso_provider?: IServiceProvider;
}

export interface IOrgStructureSettings {
	show_last_org_unit_only_interview_easy_approval: boolean;
	hide_org_easy_offer_approval: boolean;
	internal_hiring_name: string;
	filter_by_org: boolean;
	targeted_org_structure_enabled: boolean;
	show_org_structure_unit: boolean;
	connect_org_structure_with_job_template: boolean;
}

export interface IGeneralSettings {
	_id: string;
	default_currency: ICurrency;
	default_currency_obj: ICurrency;
	evaluation_form_general_comments_required: boolean;
	inviews_settings: IActiveService;
	sms_settings: IActiveService;
	default_values?: IWebsiteSettingsDefaultValues;
	internal_database?: boolean;
	dynamic_registration_form?: boolean;
	show_routing_docs?: boolean;
	performance_measurement_enabled: boolean;
	show_candidate_document: boolean;
	apply_new_agency_work_flow: boolean;
	phone_default_country: IDropdownListItem;
	show_nominee_section?: boolean;
	show_full_job_details?: boolean;
	subscription_expiry: ISubscriptionExpiry;
	multi_employer_enabled: boolean;
	ai_powered_cv_download: boolean;
	prevent_agencies_from_adding_existing_candidates: boolean;
	enable_internal_job_publish_notification: boolean;
	delegation_feature: boolean;
	restrict_job_post_visibility_by_registration_form: boolean;
	disable_skills_validation: boolean;
	enable_share_with_client: boolean;
	maintenance_details: IMaintenanceDetails;
	screen_visibility: Record<string, boolean>;
	enable_internal_data_hub: boolean;
	hiring_program_enabled: boolean;
	enable_paid_job_applications?: boolean;
	is_custom_dropdown_enabled?: boolean;
	enable_multi_period_joining_date_calendar: boolean;
	enable_salary_position: boolean;
	switch_exchange_currency_to_automatic_mode: boolean;
	enable_testing_mode: boolean;
	career_fair_enabled: boolean;
	currencyLabel: string;
	is_all_share_options_off?: boolean;
	enable_business_partner?: boolean;
	enable_multi_level_approvals?: boolean;
	disable_print_pdf_in_view_file?: boolean;
	disable_export_pdf_in_view_file?: boolean;
}

export interface IScreenVisibility {
	_id: string;
	key: string;
	translations: ITranslations;
	visible: boolean;
	sub_screens: IScreenVisibility[];
}

// Refactored IWebsiteSettings
export interface IWebsiteSettings
	extends
		ICompanyBrandingSettings,
		ILandingPageScriptsSettings,
		ISeoSettings,
		ICommunicationSettings,
		ISecuritySettings,
		IRecruitmentProcessSettings,
		IJobSeekerSettings,
		IIntegrationsSettings,
		IOrgStructureSettings,
		IGeneralSettings {}

export interface IUseWebsiteSettings {
	settings: IWebsiteSettings | undefined;
	isLoadingSettings: boolean;
	settingsError: Error | null;
	reValidateWebsiteSettings: () => void;
}

export interface IIpInfoData {
	city: string;
	country: string;
	country_name: string;
	loc: string;
	org: string;
	timezone: string;
}

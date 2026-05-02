import {TBreakdownType} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';
import {CandidateAnalysisType} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';

export const ACTIVE_JOBS_AGEING = {
	ZERO_TO_TEN: '0-10',
	ELEVEN_TO_TWENTY: '11-20',
	TWENTY_ONE_TO_THIRTY: '21-30',
	THIRTY_PLUS: '30+'
};

export const ACTIVE_JOBS_AGEING_LEGEND_LABELS = [
	ACTIVE_JOBS_AGEING.ZERO_TO_TEN,
	ACTIVE_JOBS_AGEING.ELEVEN_TO_TWENTY,
	ACTIVE_JOBS_AGEING.TWENTY_ONE_TO_THIRTY,
	ACTIVE_JOBS_AGEING.THIRTY_PLUS
];
export const SEGMENTED_DATE_OPTIONS = {
	ALL: 'all',
	CUSTOM: 'custom',
	YEARLY: 'yearly',
	QUARTERLY: 'quarterly'
};

export const VACANCY_ANALYTICS_DETAILS_PAGE_LIMIT = '9';

export const TOP_KEYWORDS_EXCLUDED_SEARCH_PARAMS = [
	'timeFrame',
	'dateFrom',
	'dateTo',
	'yearly',
	'vacancy_analysis_type',
	'vacancy_analysis_year',
	'page',
	'category'
];

export const ACTIVITY_TRANSLATION_KEYS = [
	'applied',
	'reviewed',
	'shortlisted',
	'shared',
	'interview',
	'test',
	'selected',
	'under_offer',
	'hired',
	'on_boarding',
	'successful',
	'unsuccessful',
	'junk',
	'blacklisted',
	'moved_to',
	'joining_date',
	'is_set',
	'offer',
	'shared',
	'accepted_reschedule_interview',
	'rejected_reschedule_interview',
	'candidate_rescheduled_interview',
	'interview_has_been_canceled',
	'interview_has_been_accepted',
	'interview_has_been_rejected',
	'interview_has_been_rescheduled',
	'invitation_accepted',
	'invitation_rejected',
	'candidate_put_on_hold',
	'candidate_release_from_on_hold',
	'has_shared_with_you',
	'profile_has_been_shared',
	'profile_has_been_accepted',
	'profile_has_been_rejected',
	'this_invitation_has_been_rejected',
	'this_invitation_has_been_accepted',
	'stage_name_has_been_rejected_reason',
	'stage_name_has_been_accepted_reason'
];

export const LOCATION_KEYS_MAP = {
	timeFrame: 'jobsByCountriesAndCitiesFilter',
	dateFrom: 'jobs_by_country_from',
	dateTo: 'jobs_by_country_to',
	yearly: 'jobs_by_country_year'
};

export const JOB_REQUISITION_TIME_TYPES = {
	ALL_JOBS: 'all_jobs',
	SINGLE_JOBS: 'single_jobs'
};

export const BREAKDOWN_TITLE_KEY_MAP: Record<TBreakdownType, string> = {
	org_structure: 'by_org_structure',
	country: 'by_country',
	budgeted_salary: 'by_budgeted_salary'
};

export const SOURCE_CONFIG: Record<string, {color: string; labelKey: string}> = {
	job_portal: {color: 'primary', labelKey: 'job_portal'},
	agency: {color: 'primary.4', labelKey: 'agency'},
	social_media: {color: 'primary.2', labelKey: 'social_media'},
	other: {color: 'primary.3', labelKey: 'other'}
};

export const CANDIDATE_APPLICANTS_BREAKDOWN_RANGES = ['1-5', '6-10', '10+'];

export const CANDIDATE_ANALYSIS_TITLE_KEY_MAP: Record<CandidateAnalysisType, string> = {
	by_country: 'by_country',
	by_city: 'by_city',
	by_nationality: 'by_nationality',
	by_age_group: 'by_age_groups',
	by_education: 'by_education_background'
};

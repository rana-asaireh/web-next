import {CandidateAnalysisType} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';

export const CANDIDATE_ANALYSIS_TITLE_KEY_MAP: Record<CandidateAnalysisType, string> = {
	by_country: 'by_country',
	by_city: 'by_city',
	by_nationality: 'by_nationality',
	by_age_group: 'by_age_groups',
	by_education: 'by_education_background'
};

export const SOURCE_CONFIG: Record<string, {color: string; labelKey: string}> = {
	job_portal: {color: 'primary', labelKey: 'job_portal'},
	agency: {color: 'primary.4', labelKey: 'agency'},
	social_media: {color: 'primary.2', labelKey: 'social_media'},
	other: {color: 'primary.3', labelKey: 'other'}
};

export const CANDIDATE_APPLICANTS_BREAKDOWN_RANGES = ['1-5', '6-10', '10+'];

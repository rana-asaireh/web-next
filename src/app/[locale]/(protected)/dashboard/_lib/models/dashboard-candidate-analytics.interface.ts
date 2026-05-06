import {IDashboardHookBase} from './dashboard.interface';
import {IGenderAggregation} from './dashboard-applicants-analysis.interface';
import {ComponentType} from 'react';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {IAggregationBucket, ITranslations} from '@bloovo/web-core/ui';

export interface ICandidateJobSeekerAnalysisItem extends IAggregationBucket {}

export interface ICandidateAnalyticsJobseekerDataResponse {
	total_candidate: number;
	inactive_profile: number;
	completed_profile: number;
	incomplete_profile: number;
	job_seeker_analysis: {
		by_age_group: ICandidateJobSeekerAnalysisItem[];
		by_city: ICandidateJobSeekerAnalysisItem[];
		by_country: ICandidateJobSeekerAnalysisItem[];
		by_education: ICandidateJobSeekerAnalysisItem[];
		by_nationality: ICandidateJobSeekerAnalysisItem[];
		gender: IGenderAggregation;
	};
}

export interface ICandidateAnalyticsApplicationDataResponse {
	gender: IGenderAggregation;
	job_seeker_registration_sources: ICandidateRegistrationSource[];
	total_applicants: number;
	total_applications: number;
}

export interface ICandidateRegistrationSource {
	key: string;
	count: number;
}

export interface ICandidateAnalyticsPerJobseekerResponse {
	one_to_five_applications: number;
	six_to_ten_applications: number;
	more_than_ten_applications: number;
	total_applicants: number;
}

export interface ICandidateAnalysisPerMonth {
	year: string;
	month: string;
	doc_count: number;
}

export interface ICandidateAnalyticsAnalysisResponse {
	job_seekers_analysis_per_month: ICandidateAnalysisPerMonth[];
	years_dropdown: string[];
}

export interface ICandidateRecentRegistrationHit {
	_id: string | number;
	full_name: string;
	profile_picture?: string;
	work_experiences?: string;
	current_country_of_residence?: {
		translations?: ITranslations;
	};
}

export interface ICandidateRecentRegistrationsResponse {
	hits: {
		hits: ICandidateRecentRegistrationHit[];
		total: {
			value: number;
		};
	};
}

export interface IUseDashboardCandidateAnalyticsJobseeker {
	jobseekerData: ICandidateAnalyticsJobseekerDataResponse | undefined;
	isLoading: boolean;
}

export interface IUseDashboardCandidateAnalyticsApplications {
	applicationsData: ICandidateAnalyticsApplicationDataResponse | undefined;
	isLoading: boolean;
}

export interface IUseDashboardCandidateAnalyticsPerJobseeker {
	perJobseekerData: ICandidateAnalyticsPerJobseekerResponse | undefined;
	isLoading: boolean;
}

export interface IUseDashboardCandidateAnalyticsAnalysis {
	analysisData: ICandidateAnalyticsAnalysisResponse | undefined;
	isLoading: boolean;
}

export interface IUseDashboardCandidateAnalyticsRecentRegistrations {
	users: ICandidateRecentRegistrationHit[];
	isLoading: boolean;
	isLoadingPaginatedData: boolean;
	hasNextPage: boolean;
	loadNextPage: () => void;
}

export interface IUseDashboardCandidateAnalyticsLayout extends IDashboardHookBase {}

export type CandidateAnalysisType = 'by_country' | 'by_city' | 'by_nationality' | 'by_age_group' | 'by_education';

export type CandidateExportType = 'analysis' | 'recent_registrations' | 'registration_sources' | 'registration_gender';

export interface IUseDashboardCandidateExport {
	loading: boolean;
	exportCandidateData: (type: CandidateExportType) => Promise<void>;
}

export interface IDashboardCandidateAnalysisCardProps {
	type: CandidateAnalysisType;
}

export interface DashboardCandidateGenderStatCardProps {
	label: string;
	value: string;
	icon: ComponentType<{size?: number; color?: string}>;
	color: string;
	bgColor: string;
}

export interface DashboardCandidateRegistrationProgressBarProps {
	label: string;
	maleValue: number;
	femaleValue: number;
	total: number;
}

export interface DashboardCandidateRecentRegistrationUserCardProps {
	user: ICandidateRecentRegistrationHit;
	langKey: LANGUAGES_ABBREVIATION;
}

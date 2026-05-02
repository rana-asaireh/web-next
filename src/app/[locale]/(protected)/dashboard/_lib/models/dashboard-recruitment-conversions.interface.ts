import {IElasticResponse, ITranslations} from '@bloovo/web-core/ui';

export interface IFunnelAnalysisStage extends Record<string, unknown> {
	name: string;
	translations?: ITranslations;
}

export interface IFunnelAnalysisItem {
	count: number;
	stage: IFunnelAnalysisStage;
}

export interface IRecruiterConversion {
	recruiter: {full_name: string};
	job_post: {
		translations?: Record<string, {title?: string}>;
		basic_details?: {title?: string};
	};
	average_days_to_hire: number;
	funnel_analysis: IFunnelAnalysisItem[];
}

export interface IDashboardRecruitmentConversionsRecords extends IElasticResponse {
	docs: IRecruiterConversion[];
}

export interface IDashboardRecruitmentConversions {
	records: IDashboardRecruitmentConversionsRecords;
	min?: {full_name: string}; // Fastest recruiter
	max?: {full_name: string}; // Slowest recruiter
}

export interface IRecruitmentCompareParams {
	recruiters: string[];
	job_posts: string[];
}

export interface IJobRecord {
	_id: string;
	basic_details?: {title?: string};
	translations?: Record<string, {title?: string}>;
}

export interface IRecruiterOption {
	_id: string;
	full_name: string;
}

export interface DashboardRecruiterGradientBarProps {
	item: IRecruiterConversion;
	locale: string;
	avgLabel: string;
}

export interface DashboardRecruiterHighlightCardProps {
	name: string;
	label: string;
	bg: string;
}

export interface IDashboardRecruitmentConversionsHookResult {
	data: IDashboardRecruitmentConversions | undefined;
	isLoading: boolean;
	locale: string;
	handleCompare: () => void;
	morePageUrl: string;
}
export interface IUseDashboardRecruiterConversionsWrapperResponse {
	recruitmentConversionsData: IDashboardRecruitmentConversions | undefined;
	isLoadingRecruitmentConversions: boolean;
	page: number;
	pages: number;
	dashboardPage: string;
	recruiterConversionsPage: string;
	recruitmentConversionsParams: URLSearchParams;
}

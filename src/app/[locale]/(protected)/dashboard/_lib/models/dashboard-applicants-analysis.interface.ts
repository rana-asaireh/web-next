import {ComponentType} from 'react';
import {IAggregationBucket} from '@bloovo/web-core/ui';
import {ApplicantsAnalysisType} from '@dashboard/_lib/models/dashboard-applicants-analysis.type';

/**
 * Extends the shared IAggregationBucket from @bloovo/web-core/ui
 * with an optional pre-calculated percentage field returned by this dashboard API.
 */
export interface IElasticAggregationBucket extends IAggregationBucket {
	percentage?: number;
}

export interface IElasticAggregation {
	buckets: IElasticAggregationBucket[];
}

export interface IGenderEntry {
	doc_count: number;
}

export interface IGenderAggregation {
	male: IGenderEntry;
	female: IGenderEntry;
	not_specified?: IGenderEntry;
}

export interface IDashboardApplicantsAnalysis {
	percentages: {
		total: number;
		applications: {
			country: IElasticAggregation;
			city: IElasticAggregation;
			nationality: IElasticAggregation;
			age_group: IElasticAggregation;
			education: IElasticAggregation;
			gender: IGenderAggregation;
		};
	};
	total_number_of_transfer: number;
}

export interface DashboardApplicantsAnalysisCardProps {
	title: string;
	data?: IElasticAggregation;
	total: number;
	isLoading?: boolean;
}

export interface DashboardApplicantsAnalysisSubProps {
	type: ApplicantsAnalysisType;
}

export interface DashboardApplicantsAnalysisGenderProps {
	malePercentage: number;
	femalePercentage: number;
	notSpecifiedPercentage: number;
	isLoading?: boolean;
}

export interface IDashboardCandidateRegistrationGenderProps {
	malePercentage: number;
	femalePercentage: number;
	notSpecifiedPercentage: number;
	jobseekerGender?: IGenderAggregation;
	applicationGender?: IGenderAggregation;
	onExport?: () => void;
	exportLoading?: boolean;
	isLoading?: boolean;
}

export interface IUseDashboardApplicantsAnalysis {
	applicantsAnalysisData: IDashboardApplicantsAnalysis | undefined;
	isLoading: boolean;
}

export interface IGenderPercentages {
	malePercentage: number;
	femalePercentage: number;
	notSpecifiedPercentage: number;
}

export interface IGenderCardProps {
	label: string;
	value: string;
	icon: ComponentType<{size?: number; color?: string}>;
	color: string;
	bgColor: string;
}

export interface ICustomProgressBarProps {
	label: string;
	maleValue: number;
	femaleValue: number;
	total: number;
}

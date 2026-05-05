import {IAggregationBucket} from '@bloovo/web-core/ui';
import {ApplicantsAnalysisType} from '@dashboard/_lib/models/dashboard-applicants-analysis.type';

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

export interface IDashboardApplicantsAnalysisCardProps {
	title: string;
	data?: IElasticAggregation;
	total: number;
	isLoading?: boolean;
}

export interface IDashboardApplicantsAnalysisSubProps {
	type: ApplicantsAnalysisType;
}

export interface IDashboardApplicantsAnalysisGenderProps extends IGenderPercentages {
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

export interface IHiringStatusBucketValue {
	doc_count_error_upper_bound: number;
	sum_other_doc_count: number;
	buckets: {key: string; doc_count: number}[];
}

export interface IHiringStatusBucket {
	key: string;
	value: IHiringStatusBucketValue;
	order: number;
	translations?: Record<string, {name?: string}>;
}

export interface IDashboardHiringStatus {
	stages: {
		current_stage: {
			buckets: IHiringStatusBucket[];
		};
	};
}

export interface IDashboardLastStageStatus {
	stages: {
		last_stage_counts: {
			buckets: IHiringStatusBucket[];
		};
	};
}

export interface DashboardHiringStatusItemProps {
	count: number;
	label: string;
	isLoading?: boolean;
}

export interface DashboardHiringStatusSectionProps {
	title: string;
	fieldName: string;
	buckets: IHiringStatusBucket[];
	isLoading: boolean;
	locale: string;
	noResultsLabel: string;
	stageTemplatePlaceholder: string;
}

export interface IUseDashboardLastStageStatus {
	lastStageStatusData: IDashboardLastStageStatus | undefined;
	isLoading: boolean;
}

export interface IUseDashboardHiringStatus {
	hiringStatusData: IDashboardHiringStatus | undefined;
	isLoading: boolean;
}

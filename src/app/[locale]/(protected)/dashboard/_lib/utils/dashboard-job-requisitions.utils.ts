import {IJobPostHit} from '@dashboard/_lib/models/dashboard-job-post-search.interface';
import {INestedAggregationItem} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';
import {IElasticAggregation} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';

export const mapJobTitlesToOptions = ({
	jobs
}: {
	jobs: IJobPostHit[];
}): Array<{id: string; value: string; label: string}> => {
	return jobs.map(({_id, _source: {basic_details}}: IJobPostHit) => ({
		id: _id,
		value: _id,
		label: basic_details?.title
	}));
};

export const formatDaysString = ({days}: {days?: number}): string => {
	return (days ?? 0).toFixed(2);
};

export const mergeNestedAggregationBuckets = ({
	items
}: {
	items: INestedAggregationItem[] | undefined;
}): IElasticAggregation => ({
	buckets: items?.flatMap(({value}) => value?.buckets || []) ?? []
});

export const mapYearsToOptions = ({
	years
}: {
	years?: (string | number)[];
}): Array<{id: string; value: string; label: string}> =>
	(years ?? []).map((year) => ({id: String(year), value: String(year), label: String(year)}));

import {IElasticAggregationBucket} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';

/**
 * Resolves the display label for an applicants analysis bucket.
 * Matches legacy logic: name || value.buckets[0].key || key || '0'
 */
export const getAnalysisLabel = ({bucket}: {bucket: IElasticAggregationBucket}): string => {
	if (bucket.value?.buckets?.[0]?.key) {
		return bucket.value.buckets[0].key;
	}

	return bucket.key || '0';
};

/**
 * Calculates the percentage for an applicants analysis bucket.
 * Matches legacy logic: percentage || ((doc_count / total) * 100)
 */
export const getAnalysisPercentage = ({bucket, total}: {bucket: IElasticAggregationBucket; total: number}): number => {
	if (bucket.percentage !== undefined && bucket.percentage !== null) {
		return bucket.percentage;
	}

	if (!total || total === 0) {
		return 0;
	}

	const docCount = bucket.doc_count || 0;

	return (docCount / total) * 100;
};

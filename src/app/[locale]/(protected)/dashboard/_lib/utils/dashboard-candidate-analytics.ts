import {
	ICandidateJobSeekerAnalysisItem,
	ICandidateRegistrationSource
} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';
import {
	IElasticAggregationBucket,
	IGenderAggregation
} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';

/**
 * Maps registration sources to chart data format.
 * @param sources - List of registration sources
 * @param config - Configuration for colors and label keys
 * @returns Formatted chart data
 */
export const getRegistrationSourcesChartData = (
	sources: ICandidateRegistrationSource[],
	config: Record<string, {color: string; labelKey: string}>
): {name: string; value: number; color: string}[] => {
	return sources.map(({key, count}) => ({
		name: key,
		value: count || 0,
		color: config[key]?.color || '#CED4DA'
	}));
};

/**
 * Calculates percentage from values.
 * @param value - Numerator
 * @param total - Denominator
 * @returns Percentage value
 */
export const calculatePercentage = ({value, total}: {value: number; total: number}): number => {
	return total > 0 ? (value / total) * 100 : 0;
};

/**
 * Formats percentage string.
 * @param percentage - Percentage value
 * @param precision - Decimal precision
 * @returns Formatted string
 */
export const formatPercentage = ({percentage, precision = 2}: {percentage: number; precision?: number}): string => {
	return percentage.toFixed(percentage === 0 ? 1 : precision);
};

/**
 * Extracts male, female and total counts from gender aggregation.
 * @param genderAggregation - Gender aggregation data
 * @returns Object containing male, female and total counts
 */
export const getGenderStats = ({
	genderAggregation
}: {
	genderAggregation?: IGenderAggregation;
}): {male: number; female: number; total: number} => {
	const {male, female} = genderAggregation ?? {};
	const maleCount = male?.doc_count || 0;
	const femaleCount = female?.doc_count || 0;

	return {male: maleCount, female: femaleCount, total: maleCount + femaleCount};
};

/**
 * Ensures each aggregation item has a buckets array (fixes potential undefined errors).
 * @param data - Raw aggregation data from elasticsearch
 * @returns Enriched array with buckets property
 */
export const getAggregationBuckets = ({
	rawData
}: {
	rawData: ICandidateJobSeekerAnalysisItem[];
}): IElasticAggregationBucket[] => {
	return rawData.map(({buckets, ...item}) => ({...item, buckets: buckets ?? []}));
};

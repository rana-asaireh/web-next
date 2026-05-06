import {isNullable} from '@bloovo/web-core/utils';
import {
	IElasticAggregation,
	IElasticAggregationBucket,
	IGenderAggregation,
	IGenderPercentages,
	IDashboardApplicantsAnalysis
} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';
import {ApplicantsAnalysisType} from '@dashboard/_lib/models/dashboard-applicants-analysis.type';

/**
 * Calculates male, female, and not-specified gender percentages from raw gender aggregation data.
 */
export const calculateGenderPercentages = ({
	gender,
	total
}: {
	gender?: IGenderAggregation;
	total?: number;
}): IGenderPercentages => {
	const {male, female, not_specified} = gender ?? {};
	const maleCount = male?.doc_count ?? 0;
	const femaleCount = female?.doc_count ?? 0;
	const notSpecifiedCount = not_specified?.doc_count ?? 0;

	// If total is provided, use it as the base (matches recent API logic where base is total_candidate)
	// Otherwise, fallback to the sum of gender counts
	const baseCount = total ?? maleCount + femaleCount + notSpecifiedCount;

	return {
		malePercentage: baseCount > 0 ? (maleCount / baseCount) * 100 : 0,
		femalePercentage: baseCount > 0 ? (femaleCount / baseCount) * 100 : 0,
		notSpecifiedPercentage: baseCount > 0 ? (notSpecifiedCount / baseCount) * 100 : 0
	};
};

/**
 * Resolves the display label for an applicants analysis bucket.
 * Matches legacy logic: name || value.buckets[0].key || key || '0'
 */
export const getAnalysisLabel = ({bucket}: {bucket: IElasticAggregationBucket}): string => {
	const firstBucketKey = bucket.value?.buckets?.[0]?.key;
	if (firstBucketKey) {
		return firstBucketKey;
	}

	return bucket.key || '0';
};

export const APPLICANTS_ANALYSIS_TITLE_KEYS: Record<Exclude<ApplicantsAnalysisType, 'gender'>, string> = {
	country: 'by_country',
	city: 'by_city',
	nationality: 'by_nationality',
	age_group: 'by_age_groups',
	education: 'by_education_background'
};

export const getApplicantsAnalysisDataByType = ({
	applications,
	type
}: {
	applications: IDashboardApplicantsAnalysis['percentages']['applications'] | undefined;
	type: Exclude<ApplicantsAnalysisType, 'gender'>;
}): IElasticAggregation | undefined => {
	if (!applications) return undefined;
	const {country, city, nationality, age_group, education} = applications;
	const dataMap: Record<Exclude<ApplicantsAnalysisType, 'gender'>, IElasticAggregation> = {
		country,
		city,
		nationality,
		age_group,
		education
	};

	return dataMap[type];
};

/**
 * Calculates the percentage for an applicants analysis bucket.
 * Matches legacy logic: percentage || ((doc_count / total) * 100)
 */
export const getAnalysisPercentage = ({bucket, total}: {bucket: IElasticAggregationBucket; total: number}): number => {
	const {percentage, doc_count} = bucket;
	if (!isNullable({value: percentage})) {
		return percentage as number;
	}

	if (!total || total === 0) {
		return 0;
	}

	return ((doc_count || 0) / total) * 100;
};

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
export const calculateGenderPercentages = ({gender}: {gender?: IGenderAggregation}): IGenderPercentages => {
	const {male, female, not_specified} = gender ?? {};
	const maleCount = male?.doc_count ?? 0;
	const femaleCount = female?.doc_count ?? 0;
	const notSpecifiedCount = not_specified?.doc_count ?? 0;
	const totalGenderCount = maleCount + femaleCount + notSpecifiedCount;

	return {
		malePercentage: totalGenderCount > 0 ? (maleCount / totalGenderCount) * 100 : 0,
		femalePercentage: totalGenderCount > 0 ? (femaleCount / totalGenderCount) * 100 : 0,
		notSpecifiedPercentage: totalGenderCount > 0 ? (notSpecifiedCount / totalGenderCount) * 100 : 0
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
	if (bucket.percentage !== undefined && bucket.percentage !== null) {
		return bucket.percentage;
	}

	if (!total || total === 0) {
		return 0;
	}

	const docCount = bucket.doc_count || 0;

	return (docCount / total) * 100;
};

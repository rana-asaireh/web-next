import {
	CandidateExportType,
	ICandidateJobSeekerAnalysisItem,
	ICandidateRegistrationSource
} from '@dashboard/_lib/models/dashboard-candidate-analytics.interface';
import {
	IElasticAggregationBucket,
	IGenderAggregation
} from '@dashboard/_lib/models/dashboard-applicants-analysis.interface';
import dayjs from 'dayjs';
import React from 'react';
import DashboardCandidateProfilesStats from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-profiles-stats';
import DashboardCandidateApplicationsStats from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-applications-stats';
import DashboardCandidateApplicantsBreakdown from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-applicants-breakdown';
import DashboardCandidateJobseekerAnalysis from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-jobseeker-analysis';
import DashboardCandidateRegistrationSources from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-registration-sources';
import DashboardCandidateRecentRegistrations from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-recent-registrations';
import DashboardCandidateAnalysisCard from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-analysis-card';
import DashboardCandidateGenderCard from '@dashboard/_lib/components/dashboard-candidate-analytics/dashboard-candidate-gender-card';
import {API_LINKS} from '@dashboard/_lib/constants/api';

export const getDashboardCandidateAnalyticsComponentMap = (): Record<string, React.ReactNode> => ({
	'candidate-profiles-stats': <DashboardCandidateProfilesStats />,
	'candidate-applications-stats': <DashboardCandidateApplicationsStats />,
	'candidate-applicants-breakdown': <DashboardCandidateApplicantsBreakdown />,
	'candidate-jobseeker-analysis': <DashboardCandidateJobseekerAnalysis />,
	'candidate-registration-sources': <DashboardCandidateRegistrationSources />,
	'candidate-recent-registrations': <DashboardCandidateRecentRegistrations />,
	'candidate-by-country': <DashboardCandidateAnalysisCard type="by_country" />,
	'candidate-by-city': <DashboardCandidateAnalysisCard type="by_city" />,
	'candidate-by-nationality': <DashboardCandidateAnalysisCard type="by_nationality" />,
	'candidate-by-age-groups': <DashboardCandidateAnalysisCard type="by_age_group" />,
	'candidate-by-education': <DashboardCandidateAnalysisCard type="by_education" />,
	'candidate-by-gender': <DashboardCandidateGenderCard />
});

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
/**
 * Resolves candidate analytics search parameters by merging URL search params with form filters.
 * @param searchParams - Current URL search parameters
 * @param candidate_year - Selected candidate year from form
 * @param isRecentReg - Whether the current context is for recent registrations
 * @param recent_reg_filters - Array of filters for recent registrations
 * @returns Object containing all merged parameters
 */
export const resolveCandidateAnalyticsParams = ({
	searchParams,
	candidate_year,
	isRecentReg,
	recent_reg_filters = []
}: {
	searchParams: URLSearchParams | null;
	candidate_year?: string;
	isRecentReg?: boolean;
	recent_reg_filters?: (string | Date | null | undefined)[];
}): Record<string, string> => {
	const params = Object.fromEntries(searchParams?.entries() || []);

	return {
		...params,
		...(!isRecentReg && candidate_year && {year: candidate_year}),
		...(isRecentReg && {
			education: (recent_reg_filters[0] as string) || '',
			from: recent_reg_filters[1] ? dayjs(recent_reg_filters[1]).format('YYYY-MM-DD') : '',
			to: recent_reg_filters[2] ? dayjs(recent_reg_filters[2]).format('YYYY-MM-DD') : '',
			nationality: (recent_reg_filters[3] as string) || '',
			country: (recent_reg_filters[4] as string) || '',
			city: (recent_reg_filters[5] as string) || ''
		})
	};
};

/**
 * Resolves the API URL for candidate analytics export based on the export type.
 * @param type - The type of candidate data to export
 * @returns The corresponding API endpoint from API_LINKS
 */
export const getCandidateExportApiUrl = ({type}: {type: CandidateExportType}): string => {
	const map: Record<CandidateExportType, string> = {
		analysis: API_LINKS.EXPORT_CANDIDATE_JOBSEEKER_ANALYSIS,
		recent_registrations: API_LINKS.EXPORT_CANDIDATE_RECENT_REGISTRATIONS,
		registration_sources: API_LINKS.EXPORT_CANDIDATE_REGISTRATION_SOURCES,
		registration_gender: API_LINKS.EXPORT_CANDIDATE_REGISTRATION_GENDER
	};

	return map[type];
};

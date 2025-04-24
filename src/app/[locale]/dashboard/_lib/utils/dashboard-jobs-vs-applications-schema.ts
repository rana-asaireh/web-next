import {ITranslateFunction} from '@core/models/translation.interface';

import {IDashboardJobsVsApplications} from '@dashboard/_lib/models/dashboard-jobs-vs-applications.interface';
import {formatNumber} from '@/core/utils/general';

const formatValueApplicationsStats = ({
	value,
	defaultValue = '0',
	suffix = ''
}: {
	value?: string;
	defaultValue?: string;
	suffix?: string;
}): string => {
	return value !== undefined && !isNaN(Number(value))
		? `${formatNumber({value: Math.round(Number(value))})}${suffix}`
		: defaultValue;
};

export const getApplicationsStatsSchema = ({
	t,
	applicationsStatsData
}: {
	t: ITranslateFunction;
	applicationsStatsData?: IDashboardJobsVsApplications;
}): {label: string; value: string; isCenter?: boolean}[] => {
	const {totalNumberOfViews, avgViewsPerJobPost, applicationRatio, total} =
		applicationsStatsData || {};

	return [
		{
			label: t('total_no_of_job_views'),
			value: formatValueApplicationsStats({
				value: totalNumberOfViews
			})
		},
		{
			label: t('total_no_of_applications'),
			value: formatValueApplicationsStats({
				value: total?.jobApplications
			})
		},
		{
			label: t('avg_no_of_views_per_job'),
			value: formatValueApplicationsStats({
				value: avgViewsPerJobPost,
				defaultValue: '-'
			})
		},
		{
			label: t('avg_no_of_applications_per_job'),
			value: formatValueApplicationsStats({
				value: total?.avg,
				defaultValue: '-'
			})
		},
		{
			label: t('applications_ratio'),
			value: formatValueApplicationsStats({
				value: applicationRatio,
				defaultValue: '-',
				suffix: '%'
			}),
			isCenter: true
		}
	];
};

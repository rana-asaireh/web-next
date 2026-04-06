import {ITranslateFunction} from '@bloovo/web-core/models';
import {formatNumber} from '@bloovo/web-core/utils';
import {IDashboardJobsVsApplications} from '@dashboard/_lib/models/dashboard-jobs-vs-applications.interface';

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
	const {total_number_of_views, avg_views_per_job_post, application_ratio, total} = applicationsStatsData || {};

	return [
		{
			label: t('total_no_of_job_views'),
			value: formatValueApplicationsStats({
				value: total_number_of_views?.toString()
			})
		},
		{
			label: t('total_no_of_applications'),
			value: formatValueApplicationsStats({
				value: total?.job_applications?.toString()
			})
		},
		{
			label: t('avg_no_of_views_job'),
			value: formatValueApplicationsStats({
				value: avg_views_per_job_post?.toString(),
				defaultValue: '-'
			})
		},
		{
			label: t('avg_no_of_applications_job'),
			value: formatValueApplicationsStats({
				value: total?.avg?.toString(),
				defaultValue: '-'
			})
		},
		{
			label: t('applications_ratio'),
			value: formatValueApplicationsStats({
				value: application_ratio?.toString(),
				defaultValue: '-',
				suffix: '%'
			}),
			isCenter: true
		}
	];
};

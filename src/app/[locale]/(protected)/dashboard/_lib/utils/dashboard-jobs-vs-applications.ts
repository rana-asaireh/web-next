import {IApplicationsStatsChartData, IStat} from '@dashboard/_lib/models/dashboard-jobs-vs-applications.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IDashboardChartLegend} from '@dashboard/_lib/models/dashboard-vacancies-analytics-wrapper.interface';

export const getApplicationsStatsLegends = ({t}: {t: ITranslateFunction}): IDashboardChartLegend[] => {
	return [
		{
			label: t('jobs'),
			backgroundColor: 'primary'
		},
		{
			label: t('applications'),
			backgroundColor: 'primary.3'
		}
	];
};

export const getApplicationsStatsChartData = ({chartsData}: {chartsData?: IStat[]}): IApplicationsStatsChartData[] => {
	return (chartsData || []).map((item: IStat) => {
		return {
			applicationsVsJobs: item.key_as_string || item.key?.toString() || '',
			applications: Number(item?.job_application || 0),
			jobs: Number(item?.job_post || 0)
		};
	});
};

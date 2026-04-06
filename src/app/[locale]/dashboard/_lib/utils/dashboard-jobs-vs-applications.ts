import {IDashboardChartLegend} from '@dashboard/_lib/models/dashboard-vacacnies-analytics-wrapper.interface';
import {IApplicationsStatsChartData, IStat} from '@dashboard/_lib/models/dashboard-jobs-vs-applications.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';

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
export const getApplicationsStatsChartData = ({
	chartsData
}: {
	chartsData?: IStat[];
}): IApplicationsStatsChartData[] | undefined => {
	return chartsData?.map((chartsData) => {
		return {
			applicationsVsJobs: chartsData.key_as_string,
			applications: chartsData?.job_application,
			jobs: chartsData?.job_post
		};
	});
};

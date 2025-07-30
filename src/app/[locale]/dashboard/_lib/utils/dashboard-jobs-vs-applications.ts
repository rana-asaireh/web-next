import {IDashboardChartLegend} from '@dashboard/_lib/models/dashboard-vacacnies-analytics-wrapper.interface';
import {
	IApplicationsStatsChartData,
	IStat
} from '@dashboard/_lib/models/dashboard-jobs-vs-applications.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {infoColorsArray} from '@bloovo/web-core/theme';

export const getApplicationsStatsLegends = ({
	t
}: {
	t: ITranslateFunction;
}): IDashboardChartLegend[] => {
	return [
		{
			label: t('jobs'),
			backgroundColor: infoColorsArray[5]
		},
		{
			label: t('applications'),
			backgroundColor: infoColorsArray[1]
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
			applicationsVsJobs: chartsData.keyAsString,
			applications: chartsData?.jobApplication,
			jobs: chartsData?.jobPost
		};
	});
};

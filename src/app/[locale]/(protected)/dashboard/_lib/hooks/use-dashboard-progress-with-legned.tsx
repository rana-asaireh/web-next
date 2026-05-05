import {ISectionAndLabelColor} from '@dashboard/_lib/models/dashboard-progress-with-legend.interface';
import {DASHBOARD_PROGRESS_COLORS} from '@dashboard/_lib/constants/dashboard-jobs-analytics.constants';

const useDashboardProgressWithLegend = ({
	values
}: {
	values?: Readonly<number[]>;
}): {
	sum: number;
	getDashboardProgressWidth: ({value}: {value: number}) => number;
	sectionAndLabelColor: ISectionAndLabelColor;
} => {
	const allValuesAreZero = values?.every((value) => value === 0);
	const progressValuesTotalSum = values?.reduce((value, sum) => sum + value, 0) || 0;

	const getDashboardProgressWidth = ({value}: {value: number}): number =>
		allValuesAreZero || !values?.length || progressValuesTotalSum === 0
			? 0
			: (value / progressValuesTotalSum) * 100;

	return {
		sum: progressValuesTotalSum,
		getDashboardProgressWidth,
		sectionAndLabelColor: DASHBOARD_PROGRESS_COLORS
	};
};

export default useDashboardProgressWithLegend;

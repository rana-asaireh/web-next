import {infoColorsArray, miscColorsArray} from '@/core/ui/theme/constants';
import {ISectionAndLabelColor} from '@locale/dashboard/_lib/models/dashboard-progress-with-legend.interface';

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
	const progressValuesTotalSum =
		values?.reduce((value, sum) => sum + value, 0) || 0;

	const getSectionAndLabelColor: ISectionAndLabelColor = {
		0: {
			sectionColor: infoColorsArray[0],
			labelColor: miscColorsArray[3]
		},
		1: {
			sectionColor: infoColorsArray[1],
			labelColor: miscColorsArray[3]
		},
		2: {
			sectionColor: infoColorsArray[2],
			labelColor: miscColorsArray[3]
		},
		3: {
			sectionColor: infoColorsArray[5],
			labelColor: 'white'
		}
	};
	const getDashboardProgressWidth = ({value}: {value: number}): number =>
		allValuesAreZero ? 25 : (value / progressValuesTotalSum) * 100;

	return {
		sum: progressValuesTotalSum,
		getDashboardProgressWidth,
		sectionAndLabelColor: getSectionAndLabelColor
	};
};

export default useDashboardProgressWithLegend;

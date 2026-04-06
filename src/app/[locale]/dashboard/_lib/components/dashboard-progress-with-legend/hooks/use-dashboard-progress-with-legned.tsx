import {ISectionAndLabelColor} from '@dashboard/_lib/models/dashboard-progress-with-legend.interface';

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

	const getSectionAndLabelColor: ISectionAndLabelColor = {
		0: {
			sectionColor: 'primary.1',
			labelColor: '#000'
		},
		1: {
			sectionColor: 'primary.3',
			labelColor: '#000'
		},
		2: {
			sectionColor: 'primary.2',
			labelColor: '#000'
		},
		3: {
			sectionColor: 'primary',
			labelColor: '#000'
		}
	};
	const getDashboardProgressWidth = ({value}: {value: number}): number =>
		allValuesAreZero || !values?.length || progressValuesTotalSum === 0
			? 0
			: (value / progressValuesTotalSum) * 100;

	return {
		sum: progressValuesTotalSum,
		getDashboardProgressWidth,
		sectionAndLabelColor: getSectionAndLabelColor
	};
};

export default useDashboardProgressWithLegend;

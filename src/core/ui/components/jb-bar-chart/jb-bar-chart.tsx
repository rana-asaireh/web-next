import React, {ReactNode} from 'react';
import {BarChart, BarChartProps} from '@mantine/charts';

export const JbBarChart = (props: BarChartProps): ReactNode => {
	return <BarChart {...props}></BarChart>;
};

export default JbBarChart;

import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import {InputSchema} from '@core/ui/components/models/input-base.type';
import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {IJbSegmentedControl} from '@core/ui/components/jb-segmented-control/models/jb-segmented-control.interface';

import dayjs from 'dayjs';
import {ITranslateFunction} from '@/core/models/translation.interface';

export const getDashboardFilterByTimePeriodSchema = ({
	t,
	defaultInputData,
	dateFrom,
	dateTo,
	inputKey = ''
}: {
	t: ITranslateFunction;
	defaultInputData?: IDashboardFilterByTimeDefaultInputData;
	dateFrom?: Date | string;
	dateTo?: Date | string;
	inputKey: string;
}): InputSchema[] => {
	const {yearsDropdown, minDate} = defaultInputData || {};
	const todayDate = dayjs(new Date()).toDate();
	const formattedMinDate = dayjs(minDate).toDate();

	return [
		{
			name: `yearly${inputKey}`,
			inputType: INPUT_TYPE.SELECT,
			clearable: false,
			searchable: false,
			options: yearsDropdown?.map((year) => ({
				id: year,
				label: year,
				value: year
			}))
		},
		{
			name: `custom${inputKey}`,
			children: [
				{
					name: `dateFrom${inputKey}`,
					placeholder: t('from'),
					inputType: INPUT_TYPE.DATE_PICKER,
					valuePath: 'dateFrom',
					minDate: formattedMinDate,
					maxDate: dateTo ? dayjs(dateTo).toDate() : todayDate
				},
				{
					name: `dateTo${inputKey}`,
					placeholder: t('to'),
					valuePath: 'dateTo',
					inputType: INPUT_TYPE.DATE_PICKER,
					minDate: dateFrom
						? dayjs(dateFrom).toDate()
						: formattedMinDate,
					maxDate: todayDate
				}
			]
		}
	];
};

export const getDashboardSegmentsDateButtonsSchema = ({
	t,
	inputKey = ''
}: {
	t: ITranslateFunction;
	inputKey: string;
}): IJbSegmentedControl => {
	return {
		name: `timeFrame${inputKey}`,
		inputType: INPUT_TYPE.SEGMENTED_CONTROL,
		options: [
			{
				label: t('all_time'),
				value: 'all'
			},
			{
				label: t('yearly'),
				value: 'yearly'
			},
			{
				label: t('custom'),
				value: 'custom'
			}
		]
	};
};

export const getDashboardSelectedSegmentInputSchema = ({
	dashboardFilterByTimePeriodSchema,
	timeFrame
}: {
	dashboardFilterByTimePeriodSchema: InputSchema[];
	timeFrame?: string;
}): InputSchema[] => {
	return dashboardFilterByTimePeriodSchema.filter(
		(field) => timeFrame === field.name
	);
};

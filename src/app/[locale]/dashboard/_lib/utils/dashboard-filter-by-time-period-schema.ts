import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IKbSegmentedControl} from '@bloovo/web-core/ui';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import dayjs from 'dayjs';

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
			SWRConfig,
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
}): IKbSegmentedControl => {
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

import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IKbSegmentedControl} from '@bloovo/web-core/ui';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import dayjs from 'dayjs';
import {SEGMENTED_DATE_OPTIONS} from '@dashboard/_lib/constants/constants';

export const getDashboardFilterApplicationSchema = ({
	t,
	defaultInputData = {},
	dateFrom,
	dateTo
}: {
	t: ITranslateFunction;
	defaultInputData?: IDashboardFilterByTimeDefaultInputData;
	dateFrom?: Date | string;
	dateTo?: Date | string;
}): InputSchema[] => {
	const {minDate} = defaultInputData || {};
	const todayDate = dayjs(new Date()).toDate();
	const formattedMinDate = minDate ? dayjs(minDate).toDate() : dayjs().subtract(10, 'year').toDate();
	const yearsOptions = ['2023', '2024', '2025', '2026'].map((year) => ({
		id: year,
		label: year,
		value: year
	}));

	return [
		{
			name: SEGMENTED_DATE_OPTIONS.YEARLY,
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			clearable: false,
			searchable: false,
			size: 'md',
			options: () => yearsOptions
		},
		{
			name: SEGMENTED_DATE_OPTIONS.QUARTERLY,
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			clearable: false,
			searchable: false,
			size: 'md',
			options: () => yearsOptions
		},
		{
			name: SEGMENTED_DATE_OPTIONS.CUSTOM,
			children: [
				{
					name: 'dateFromApplication',
					placeholder: t('from'),
					inputType: INPUT_TYPE.DATE_PICKER,
					valuePath: 'dateFrom',
					minDate: formattedMinDate,
					maxDate: dateTo ? dayjs(dateTo).toDate() : todayDate
				},
				{
					name: 'dateToApplication',
					placeholder: t('to'),
					valuePath: 'dateTo',
					inputType: INPUT_TYPE.DATE_PICKER,
					minDate: dateFrom ? dayjs(dateFrom).toDate() : formattedMinDate,
					maxDate: todayDate
				}
			]
		}
	];
};

export const getDashboardSegmentsApplicationSchema = ({t}: {t: ITranslateFunction}): IKbSegmentedControl => {
	return {
		name: 'timeFrameApplication',
		inputType: INPUT_TYPE.SEGMENTED_CONTROL,
		options: [
			{label: t('all_time'), value: SEGMENTED_DATE_OPTIONS.ALL},
			{label: t('yearly'), value: SEGMENTED_DATE_OPTIONS.YEARLY},
			{label: t('quarterly'), value: SEGMENTED_DATE_OPTIONS.QUARTERLY},
			{label: t('custom'), value: SEGMENTED_DATE_OPTIONS.CUSTOM}
		]
	};
};

export const getDashboardSelectedSegmentInputSchema = ({
	dashboardFilterApplicationSchema,
	timeFrame
}: {
	dashboardFilterApplicationSchema: InputSchema[];
	timeFrame?: string;
}): InputSchema[] => {
	return dashboardFilterApplicationSchema.filter((field) => field.name === timeFrame);
};

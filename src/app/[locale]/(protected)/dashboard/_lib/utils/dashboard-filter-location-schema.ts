import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IKbSegmentedControl, ITranslatedEntity} from '@bloovo/web-core/ui';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import dayjs from 'dayjs';
import {SEGMENTED_DATE_OPTIONS} from '@dashboard/_lib/constants/constants';

export const getDashboardFilterLocationSchema = ({
	t,
	defaultInputData = {},
	dateFrom,
	dateTo,
	locale
}: {
	t: ITranslateFunction;
	defaultInputData?: IDashboardFilterByTimeDefaultInputData;
	dateFrom?: Date | string;
	dateTo?: Date | string;
	locale: string;
}): InputSchema[] => {
	const {minDate, yearsDropdown} = defaultInputData || {};
	const todayDate = dayjs(new Date()).toDate();
	const formattedMinDate = minDate ? dayjs(minDate).toDate() : dayjs().subtract(10, 'year').toDate();
	const yearsOptions = yearsDropdown?.map((year) => ({id: year, label: year, value: year})) ?? [];

	return [
		{
			name: 'yearlyLocation',
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			clearable: false,
			searchable: false,
			size: 'md',
			options: () => yearsOptions
		},
		{
			name: `${SEGMENTED_DATE_OPTIONS.CUSTOM}Location`,
			children: [
				{
					name: 'dateFromLocation',
					placeholder: t('from'),
					inputType: INPUT_TYPE.DATE_PICKER,
					valuePath: 'dateFrom',
					minDate: formattedMinDate,
					maxDate: dateTo ? dayjs(dateTo).toDate() : todayDate,
					size: 'md'
				},
				{
					name: 'dateToLocation',
					placeholder: t('to'),
					valuePath: 'dateTo',
					inputType: INPUT_TYPE.DATE_PICKER,
					minDate: dateFrom ? dayjs(dateFrom).toDate() : formattedMinDate,
					maxDate: todayDate,
					size: 'md'
				}
			]
		},
		{
			name: 'jobStatusLocation',
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			dropdownConfig: {
				api: `${JOBS_API_LINKS.JOB_STATUS}`
			},
			options: ({data}) => {
				return (
					(data as ITranslatedEntity[])?.map((status) => ({
						label: getFieldTranslation({field: status, locale}) || status.name,
						value: status._id,
						id: status._id
					})) || []
				);
			},
			placeholder: t('status'),
			searchable: true,
			size: 'md'
		}
	];
};

export const getDashboardSegmentsLocationSchema = ({t}: {t: ITranslateFunction}): IKbSegmentedControl => {
	return {
		name: 'timeFrameLocation',
		inputType: INPUT_TYPE.SEGMENTED_CONTROL,
		options: [
			{label: t('yearly'), value: SEGMENTED_DATE_OPTIONS.YEARLY},
			{label: t('custom'), value: SEGMENTED_DATE_OPTIONS.CUSTOM}
		]
	};
};

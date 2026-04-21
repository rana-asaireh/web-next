import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IKbSegmentedControl, ITranslatedEntity} from '@bloovo/web-core/ui';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import dayjs from 'dayjs';
import {SEGMENTED_DATE_OPTIONS} from '@dashboard/_lib/constants/constants';

export const getDashboardFilterByTimePeriodSchema = ({
	t,
	defaultInputData = {},
	dateFrom,
	dateTo,
	inputKey = '',
	locale
}: {
	t: ITranslateFunction;
	defaultInputData?: IDashboardFilterByTimeDefaultInputData;
	dateFrom?: Date | string;
	dateTo?: Date | string;
	inputKey: string;
	locale: string;
}): InputSchema[] => {
	const {yearsDropdown, minDate} = defaultInputData || {};
	const todayDate = dayjs(new Date()).toDate();
	const formattedMinDate = minDate ? dayjs(minDate).toDate() : dayjs().subtract(10, 'year').toDate();

	return [
		{
			name: `${SEGMENTED_DATE_OPTIONS.ALL}${inputKey}`,
			inputType: INPUT_TYPE.TEXT,
			columnsSpan: {md: 0}
		},
		{
			name: `${SEGMENTED_DATE_OPTIONS.YEARLY}${inputKey}`,
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			clearable: false,
			searchable: false,
			size: 'md',
			options: () => {
				const finalYears = yearsDropdown || [];

				return finalYears.map((year) => ({
					id: year,
					label: year,
					value: year
				}));
			}
		},
		{
			name: `${SEGMENTED_DATE_OPTIONS.QUARTERLY}${inputKey}`,
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			clearable: false,
			searchable: false,
			size: 'md',
			options: () => {
				const finalYears = yearsDropdown || [];

				return finalYears.map((year) => ({
					id: year,
					label: year,
					value: year
				}));
			}
		},
		{
			name: `${SEGMENTED_DATE_OPTIONS.CUSTOM}${inputKey}`,
			children: [
				{
					name: `dateFrom${inputKey}`,
					placeholder: t('from'),
					inputType: INPUT_TYPE.DATE_PICKER,
					valuePath: 'dateFrom',
					minDate: formattedMinDate,
					maxDate: dateTo ? dayjs(dateTo).toDate() : todayDate,
					size: 'md'
				},
				{
					name: `dateTo${inputKey}`,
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
			name: `jobStatus${inputKey}`,
			inputType: INPUT_TYPE.DROPDOWN_MULTI_SELECT,
			SWRConfig,
			dropdownConfig: {
				api: `${JOBS_API_LINKS.JOB_STATUS}?name=Published&name=Expired`
			},
			options: ({data}) => {
				const backendOptions =
					(data as ITranslatedEntity[])?.map((status) => ({
						label: getFieldTranslation({field: status, locale}) || status.name,
						value: status._id,
						id: status._id
					})) || [];

				if (backendOptions.length > 0) return backendOptions;

				// Fallback to static options if API is empty/broken
				return [
					{label: t('published'), value: 'Published', id: 'published'},
					{label: t('expired'), value: 'Expired', id: 'expired'}
				];
			},
			placeholder: t('status'),
			searchable: true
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
	const options = [
		{
			label: t('yearly'),
			value: SEGMENTED_DATE_OPTIONS.YEARLY
		},
		{
			label: t('custom'),
			value: SEGMENTED_DATE_OPTIONS.CUSTOM
		}
	];

	// For Application Stats, we add All Time and Quarterly
	if (inputKey === 'Application') {
		options.unshift({
			label: t('all_time'),
			value: SEGMENTED_DATE_OPTIONS.ALL
		});

		// Insert Quarterly before Custom
		options.splice(2, 0, {
			label: t('quarterly'),
			value: SEGMENTED_DATE_OPTIONS.QUARTERLY
		});
	}

	return {
		name: `timeFrame${inputKey}`,
		inputType: INPUT_TYPE.SEGMENTED_CONTROL,
		options
	};
};

export const getDashboardSelectedSegmentInputSchema = ({
	dashboardFilterByTimePeriodSchema,
	timeFrame,
	inputKey = ''
}: {
	dashboardFilterByTimePeriodSchema: InputSchema[];
	timeFrame?: string;
	inputKey: string;
}): InputSchema[] => {
	const statusName = `jobStatus${inputKey}`;

	// Include the selected timeframe field and the status field (if relevant)
	return dashboardFilterByTimePeriodSchema.filter((field) => field.name === timeFrame || field.name === statusName);
};

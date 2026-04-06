import {FieldValues, useFormContext} from 'react-hook-form';
import {useEffect, useCallback} from 'react';
import {
	getDashboardFilterByTimePeriodSchema,
	getDashboardSelectedSegmentInputSchema
} from '@dashboard/_lib/utils/dashboard-filter-by-time-period-schema';
import {useTranslations} from 'next-intl';
import {SEGMENTED_DATE_OPTIONS} from '@dashboard/_lib/constants/constants';
import {
	IDashboardFilterByTimeDefaultInputData,
	IUseDashboardFilterByTimePeriod
} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import dayjs from 'dayjs';
import {ReadonlyURLSearchParams} from 'next/navigation';

const useDashboardFilterByTimePeriod = ({
	defaultInputData = {},
	inputKey
}: {
	defaultInputData?: IDashboardFilterByTimeDefaultInputData;
	inputKey: string;
}): IUseDashboardFilterByTimePeriod => {
	const {watch, setValue} = useFormContext<IDashboardFormData | FieldValues>();
	const t = useTranslations('dashboard');

	const [timeFrame, dateFrom, dateTo, yearly, quarterly, status] = watch([
		`timeFrame${inputKey}`,
		`dateFrom${inputKey}`,
		`dateTo${inputKey}`,
		`yearly${inputKey}`,
		`quarterly${inputKey}`,
		`jobStatus${inputKey}`
	]);

	const lastYearAdded: string = yearly || quarterly || (defaultInputData?.yearsDropdown?.[0] as string);

	useEffect(() => {
		if (
			(timeFrame === SEGMENTED_DATE_OPTIONS.YEARLY || timeFrame === SEGMENTED_DATE_OPTIONS.QUARTERLY) &&
			!yearly &&
			!quarterly
		) {
			setValue(`yearly${inputKey}`, lastYearAdded);
			setValue(`quarterly${inputKey}`, lastYearAdded);
		}
	}, [lastYearAdded, timeFrame, inputKey, yearly, quarterly, setValue]);

	const dashboardFilterByTimePeriodSchema = getDashboardFilterByTimePeriodSchema({
		t,
		defaultInputData,
		dateFrom,
		dateTo,
		inputKey
	});
	const dashboardSelectedSegmentInputSchema = getDashboardSelectedSegmentInputSchema({
		timeFrame: `${timeFrame}${inputKey}`,
		dashboardFilterByTimePeriodSchema,
		inputKey
	});

	const onSegmentChange = ({inputName}: {inputName: string}): void => {
		setValue(`timeFrame${inputKey}`, inputName);
	};

	const getQueryParamsBasedOnTimeOptions = useCallback(
		({searchParams, additionalParams}: {searchParams: ReadonlyURLSearchParams; additionalParams?: FieldValues}) => {
			const currentParams = Object.fromEntries(searchParams.entries());
			const {keysMap} = defaultInputData;

			const params: FieldValues = {
				...currentParams,
				...additionalParams
			};

			const timeFrameKey = keysMap?.timeFrame || 'time_frame';
			const yearlyKey = keysMap?.yearly || 'year';
			const dateFromKey = keysMap?.dateFrom || 'custom_from';
			const dateToKey = keysMap?.dateTo || 'custom_to';

			// Remove stale keys
			delete params[timeFrameKey];
			delete params[yearlyKey];
			delete params[dateFromKey];
			delete params[dateToKey];

			switch (timeFrame) {
				case SEGMENTED_DATE_OPTIONS.YEARLY:
					params[timeFrameKey] = SEGMENTED_DATE_OPTIONS.YEARLY;
					if (yearly || quarterly) params[yearlyKey] = yearly || quarterly;
					break;
				case SEGMENTED_DATE_OPTIONS.QUARTERLY:
					params[timeFrameKey] = SEGMENTED_DATE_OPTIONS.QUARTERLY;
					if (yearly || quarterly) params[yearlyKey] = yearly || quarterly;
					break;
				case SEGMENTED_DATE_OPTIONS.CUSTOM:
					params[timeFrameKey] = SEGMENTED_DATE_OPTIONS.CUSTOM;
					if (dateFrom) params[dateFromKey] = dayjs(dateFrom).format('YYYY-MM-DD');
					if (dateTo) params[dateToKey] = dayjs(dateTo).format('YYYY-MM-DD');
					break;
				case SEGMENTED_DATE_OPTIONS.ALL:
				default:
					params[timeFrameKey] = inputKey === 'Location' ? 'all' : 'all_time';
					break;
			}

			// Handle Status (Currently only for Location)
			if (inputKey === 'Location') {
				if (status?.length > 0) {
					params['jobs_by_country_status'] = status;
				} else {
					delete params['jobs_by_country_status'];
				}
			}

			return params;
		},
		[defaultInputData, timeFrame, dateFrom, dateTo, yearly, quarterly, status, inputKey]
	);

	return {
		onSegmentChange,
		getQueryParamsBasedOnTimeOptions,
		dashboardSelectedSegmentInputSchema
	};
};
export default useDashboardFilterByTimePeriod;

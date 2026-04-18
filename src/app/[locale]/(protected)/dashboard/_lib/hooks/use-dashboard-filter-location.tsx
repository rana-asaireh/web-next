import {useFormContext, FieldValues} from 'react-hook-form';
import {useEffect} from 'react';
import {getDashboardFilterLocationSchema} from '@dashboard/_lib/utils/dashboard-filter-location-schema';
import {getDashboardSelectedSegmentInputSchema} from '@dashboard/_lib/utils/dashboard-filter-by-time-period-schema';
import {useTranslations, useLocale} from 'next-intl';
import {SEGMENTED_DATE_OPTIONS} from '@dashboard/_lib/constants/constants';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import dayjs from 'dayjs';
import {ReadonlyURLSearchParams} from 'next/navigation';
import {IUseDashboardFilterLocation} from '@dashboard/_lib/models/dashboard-filter-location.interface';

const useDashboardFilterLocation = ({
	defaultInputData = {}
}: {
	defaultInputData?: IDashboardFilterByTimeDefaultInputData;
}): IUseDashboardFilterLocation => {
	const {watch, setValue} = useFormContext<IDashboardFormData>();
	const t = useTranslations('dashboard');
	const locale = useLocale();

	const [timeFrame, dateFrom, dateTo, yearly, status] = watch([
		'timeFrameLocation',
		'dateFromLocation',
		'dateToLocation',
		'yearlyLocation',
		'jobStatusLocation'
	]);

	const lastYearAdded: string = yearly || (defaultInputData?.yearsDropdown?.[0] as string);

	useEffect(() => {
		if (timeFrame === SEGMENTED_DATE_OPTIONS.YEARLY && !yearly) {
			setValue('yearlyLocation', lastYearAdded);
		}
	}, [lastYearAdded, timeFrame, yearly, setValue]);

	const dashboardFilterLocationSchema = getDashboardFilterLocationSchema({
		t,
		defaultInputData,
		dateFrom,
		dateTo,
		locale
	});
	const dashboardSelectedSegmentInputSchema = getDashboardSelectedSegmentInputSchema({
		timeFrame,
		dashboardFilterByTimePeriodSchema: dashboardFilterLocationSchema,
		inputKey: 'Location'
	});

	const onSegmentChange = ({inputName}: {inputName: string}): void => {
		setValue('timeFrameLocation', inputName);
	};

	const getQueryParamsBasedOnTimeOptions = ({
		searchParams,
		additionalParams
	}: {
		searchParams: ReadonlyURLSearchParams;
		additionalParams?: FieldValues;
	}): FieldValues => {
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

		delete params[timeFrameKey];
		delete params[yearlyKey];
		delete params[dateFromKey];
		delete params[dateToKey];

		switch (timeFrame) {
			case SEGMENTED_DATE_OPTIONS.YEARLY:
				params[timeFrameKey] = SEGMENTED_DATE_OPTIONS.YEARLY;
				if (yearly) params[yearlyKey] = yearly;
				break;
			case SEGMENTED_DATE_OPTIONS.CUSTOM:
				params[timeFrameKey] = SEGMENTED_DATE_OPTIONS.CUSTOM;
				if (dateFrom) params[dateFromKey] = dayjs(dateFrom).format('YYYY-MM-DD');
				if (dateTo) params[dateToKey] = dayjs(dateTo).format('YYYY-MM-DD');
				break;
			default:
				params[timeFrameKey] = 'all';
				break;
		}

		if (status && status.length > 0) {
			params['jobs_by_country_status'] = status;
		} else {
			delete params['jobs_by_country_status'];
		}

		return params;
	};

	return {
		onSegmentChange,
		getQueryParamsBasedOnTimeOptions,
		dashboardSelectedSegmentInputSchema
	};
};

export default useDashboardFilterLocation;

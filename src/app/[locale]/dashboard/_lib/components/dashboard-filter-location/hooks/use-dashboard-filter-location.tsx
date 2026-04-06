import {useFormContext, FieldValues} from 'react-hook-form';
import {useEffect, useCallback} from 'react';
import {
	getDashboardFilterLocationSchema,
	getDashboardSelectedSegmentInputSchema
} from '@dashboard/_lib/utils/dashboard-filter-location-schema';
import {useTranslations} from 'next-intl';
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
		dateTo
	});
	const dashboardSelectedSegmentInputSchema = getDashboardSelectedSegmentInputSchema({
		timeFrame,
		dashboardFilterLocationSchema
	});

	const onSegmentChange = ({inputName}: {inputName: string}): void => {
		setValue('timeFrameLocation', inputName);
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

			// Handle Status
			if (status && status.length > 0) {
				params['jobs_by_country_status'] = status;
			} else {
				delete params['jobs_by_country_status'];
			}

			return params;
		},
		[defaultInputData, timeFrame, dateFrom, dateTo, yearly, status]
	);

	return {
		onSegmentChange,
		getQueryParamsBasedOnTimeOptions,
		dashboardSelectedSegmentInputSchema
	};
};

export default useDashboardFilterLocation;

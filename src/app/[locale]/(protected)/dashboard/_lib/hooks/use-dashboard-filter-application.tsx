import {useFormContext, FieldValues, useWatch} from 'react-hook-form';
import {useEffect, useCallback} from 'react';
import {getDashboardFilterApplicationSchema} from '@dashboard/_lib/utils/dashboard-filter-application-schema';
import {getDashboardSelectedSegmentInputSchema} from '@dashboard/_lib/utils/dashboard-filter-by-time-period-schema';
import {useTranslations} from 'next-intl';
import {SEGMENTED_DATE_OPTIONS} from '@dashboard/_lib/constants/constants';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import {IDashboardFormData, IUseDashboardFilterApplication} from '@dashboard/_lib/models/dashboard.interface';
import dayjs from 'dayjs';
import {ReadonlyURLSearchParams} from 'next/navigation';

const useDashboardFilterApplication = ({
	defaultInputData = {}
}: {
	defaultInputData?: IDashboardFilterByTimeDefaultInputData;
}): IUseDashboardFilterApplication => {
	const t = useTranslations('dashboard');
	const {control, setValue} = useFormContext<IDashboardFormData>();
	const timeFrame = useWatch({control, name: 'timeFrameApplication'});
	const dateFrom = useWatch({control, name: 'dateFromApplication'});
	const dateTo = useWatch({control, name: 'dateToApplication'});
	const yearly = useWatch({control, name: SEGMENTED_DATE_OPTIONS.YEARLY as keyof IDashboardFormData});
	const quarterly = useWatch({control, name: SEGMENTED_DATE_OPTIONS.QUARTERLY as keyof IDashboardFormData});

	const lastYearAdded: string =
		(yearly as string) || (quarterly as string) || (defaultInputData?.yearsDropdown?.[0] as string);

	useEffect(() => {
		if (
			(timeFrame === SEGMENTED_DATE_OPTIONS.YEARLY || timeFrame === SEGMENTED_DATE_OPTIONS.QUARTERLY) &&
			!yearly &&
			!quarterly
		) {
			setValue(SEGMENTED_DATE_OPTIONS.YEARLY as keyof IDashboardFormData, lastYearAdded);
			setValue(SEGMENTED_DATE_OPTIONS.QUARTERLY as keyof IDashboardFormData, lastYearAdded);
		}
	}, [lastYearAdded, timeFrame, yearly, quarterly, setValue]);

	const dashboardFilterApplicationSchema = getDashboardFilterApplicationSchema({
		t,
		defaultInputData,
		dateFrom,
		dateTo
	});
	const dashboardSelectedSegmentInputSchema = getDashboardSelectedSegmentInputSchema({
		timeFrame,
		dashboardFilterByTimePeriodSchema: dashboardFilterApplicationSchema,
		inputKey: ''
	});

	const onSegmentChange = ({inputName}: {inputName: string}): void => {
		setValue('timeFrameApplication', inputName);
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
					params[yearlyKey] = yearly || lastYearAdded;
					break;
				case SEGMENTED_DATE_OPTIONS.QUARTERLY:
					params[timeFrameKey] = SEGMENTED_DATE_OPTIONS.QUARTERLY;
					params[yearlyKey] = quarterly || lastYearAdded;
					break;
				case SEGMENTED_DATE_OPTIONS.CUSTOM:
					params[timeFrameKey] = SEGMENTED_DATE_OPTIONS.CUSTOM;
					if (dateFrom) params[dateFromKey] = dayjs(dateFrom).format('YYYY-MM-DD');
					if (dateTo) params[dateToKey] = dayjs(dateTo).format('YYYY-MM-DD');
					break;
				case SEGMENTED_DATE_OPTIONS.ALL:
				default:
					params[timeFrameKey] = 'all_time';
					break;
			}

			return params;
		},
		[defaultInputData, timeFrame, dateFrom, dateTo, yearly, quarterly]
	);

	return {
		onSegmentChange,
		getQueryParamsBasedOnTimeOptions,
		dashboardSelectedSegmentInputSchema
	};
};

export default useDashboardFilterApplication;

import {FieldValues, useFormContext} from 'react-hook-form';
import {useEffect} from 'react';
import {
	getDashboardFilterByTimePeriodSchema,
	getDashboardSelectedSegmentInputSchema
} from '@dashboard/_lib/utils/dashboard-filter-by-time-period-schema';
import {useTranslations, useLocale} from 'next-intl';
import {SEGMENTED_DATE_OPTIONS} from '@dashboard/_lib/constants/constants';
import {
	IDashboardFilterByTimeDefaultInputData,
	IUseDashboardFilterByTimePeriod
} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {getQueryParamsBasedOnTimeOptions} from '@dashboard/_lib/utils/dashboard-filter-application';

const useDashboardFilterByTimePeriod = ({
	defaultInputData = {},
	inputKey
}: {
	defaultInputData?: IDashboardFilterByTimeDefaultInputData;
	inputKey: string;
}): IUseDashboardFilterByTimePeriod => {
	const {watch, setValue} = useFormContext<IDashboardFormData | FieldValues>();
	const t = useTranslations('dashboard');
	const locale = useLocale();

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
		inputKey,
		locale: locale.toUpperCase()
	});
	const dashboardSelectedSegmentInputSchema = getDashboardSelectedSegmentInputSchema({
		timeFrame: `${timeFrame}${inputKey}`,
		dashboardFilterByTimePeriodSchema,
		inputKey
	});

	const onSegmentChange = ({inputName}: {inputName: string}): void => {
		setValue(`timeFrame${inputKey}`, inputName);
	};

	return {
		onSegmentChange,
		getQueryParamsBasedOnTimeOptions: (args) =>
			getQueryParamsBasedOnTimeOptions({
				...args,
				defaultInputData,
				timeFrame: timeFrame as string,
				yearly: yearly as string,
				quarterly: quarterly as string,
				dateFrom: dateFrom as Date,
				dateTo: dateTo as Date,
				lastYearAdded,
				inputKey,
				status
			}),
		dashboardSelectedSegmentInputSchema
	};
};

export default useDashboardFilterByTimePeriod;

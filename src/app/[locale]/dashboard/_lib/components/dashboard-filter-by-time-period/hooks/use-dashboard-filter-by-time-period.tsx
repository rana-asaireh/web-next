import {FieldValues, useFormContext} from 'react-hook-form';
import {useEffect} from 'react';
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
import {excludeKeysFormSearchParams} from '@bloovo/web-core/utils';

const useDashboardFilterByTimePeriod = ({
	defaultInputData = {},
	inputKey
}: {
	defaultInputData?: IDashboardFilterByTimeDefaultInputData;
	inputKey: string;
}): IUseDashboardFilterByTimePeriod => {
	const {watch, setValue, resetField} = useFormContext<
		IDashboardFormData | FieldValues
	>();
	const t = useTranslations('dashboard');

	const [timeFrame, dateFrom, dateTo, yearly] = watch([
		`timeFrame${inputKey}`,
		`dateFrom${inputKey}`,
		`dateTo${inputKey}`,
		`yearly${inputKey}`
	]);

	const lastYearAdded: string =
		yearly || (defaultInputData?.yearsDropdown?.[0] as string);

	useEffect(() => {
		setValue(`yearly${inputKey}`, lastYearAdded);
	}, [lastYearAdded, timeFrame]);

	const dashboardFilterByTimePeriodSchema =
		getDashboardFilterByTimePeriodSchema({
			t,
			defaultInputData,
			dateFrom,
			dateTo,
			inputKey
		});
	const dashboardSelectedSegmentInputSchema =
		getDashboardSelectedSegmentInputSchema({
			timeFrame: `${timeFrame}${inputKey}`,
			dashboardFilterByTimePeriodSchema
		});

	const onSegmentChange = ({inputName}: {inputName: string}): void => {
		if (inputName === `timeFrame${inputKey}`) {
			resetField(`yearly${inputKey}`);
			resetField(`dateFrom${inputKey}`);
			resetField(`dateTo${inputKey}`);
		}
	};

	const getQueryParamsBasedOnTimeOptions = ({
		searchParams,
		additionalParams
	}: {
		searchParams: ReadonlyURLSearchParams;
		additionalParams?: FieldValues;
	}) => {
		const searchParamsExcluded = excludeKeysFormSearchParams({
			searchParams,
			excludedKeys: ['dateFrom', 'dateTo']
		});
		const initialOptions = {
			timeFrame,
			...additionalParams,
			...searchParamsExcluded
		};
		let options: IDashboardFormData | FieldValues = {...initialOptions};
		switch (timeFrame) {
			case SEGMENTED_DATE_OPTIONS.CUSTOM:
				if (dateFrom) options.dateFrom = dateFrom;
				if (dateTo) options.dateTo = dateTo;
				break;
			case SEGMENTED_DATE_OPTIONS.YEARLY:
				if (yearly) {
					options = {
						...initialOptions,
						dateFrom: dayjs(`${yearly}-01-01`)
							.utc(true)
							.toISOString(),
						dateTo: dayjs(`${yearly}-12-31`).utc(true).toISOString()
					};
				}
				break;
			case SEGMENTED_DATE_OPTIONS.ALL:
				options = {...initialOptions};
				break;
		}

		return options;
	};

	return {
		onSegmentChange,
		getQueryParamsBasedOnTimeOptions,
		dashboardSelectedSegmentInputSchema
	};
};
export default useDashboardFilterByTimePeriod;

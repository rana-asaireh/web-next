import {FieldValues} from 'react-hook-form';
import {ReadonlyURLSearchParams} from 'next/navigation';
import dayjs from 'dayjs';
import {SEGMENTED_DATE_OPTIONS} from '@dashboard/_lib/constants/constants';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';

export const getQueryParamsBasedOnTimeOptions = ({
	searchParams,
	additionalParams,
	defaultInputData,
	timeFrame,
	yearly,
	quarterly,
	dateFrom,
	dateTo,
	lastYearAdded,
	inputKey,
	status
}: {
	searchParams: ReadonlyURLSearchParams;
	additionalParams?: FieldValues;
	defaultInputData: IDashboardFilterByTimeDefaultInputData;
	timeFrame?: string;
	yearly?: string;
	quarterly?: string;
	dateFrom?: string | Date | null;
	dateTo?: string | Date | null;
	lastYearAdded: string;
	inputKey?: string;
	status?: string;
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
			if (inputKey) {
				if (yearly || quarterly) params[yearlyKey] = yearly || quarterly;
			} else {
				params[yearlyKey] = yearly || lastYearAdded;
			}
			break;
		case SEGMENTED_DATE_OPTIONS.QUARTERLY:
			params[timeFrameKey] = SEGMENTED_DATE_OPTIONS.QUARTERLY;
			if (inputKey) {
				if (yearly || quarterly) params[yearlyKey] = yearly || quarterly;
			} else {
				params[yearlyKey] = quarterly || lastYearAdded;
			}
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

	if (inputKey === 'Location') {
		if (status && status.length > 0) {
			params['jobs_by_country_status'] = status;
		} else {
			delete params['jobs_by_country_status'];
		}
	}

	return params;
};

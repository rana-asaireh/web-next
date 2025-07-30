import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {
	IDashboardByLocations,
	IUseDashboardJobsByLocationsResponse
} from '@dashboard/_lib/models/dashboard-jobs-by-locations.interface';
import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {FieldValues, useFormContext} from 'react-hook-form';
import {useEffect, useState} from 'react';
import useDashboardFilterByTimePeriod from '@dashboard/_lib/components/dashboard-filter-by-time-period/hooks/use-dashboard-filter-by-time-period';
import {
	DashboardFilterByTimePeriodInputKeyType,
	IDashboardFilterByTimeDefaultInputData
} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';

export const useDashboardJobsByLocations =
	(): IUseDashboardJobsByLocationsResponse => {
		const {watch} = useFormContext<IDashboardFormData>();
		const searchParams = useSearchParams();
		const [queryParams, setQueryParams] = useState<FieldValues>({});

		const [timeFrame, dateFrom, dateTo, yearly, locationType, jobStatus] =
			watch([
				'timeFrameLocation',
				'dateFromLocation',
				'dateToLocation',
				'yearlyLocation',
				'locationType',
				'jobStatus'
			]);
		const isFilterByCountry = locationType == 'country';

		const queryString = convertSearchParamsToQueryString({
			searchParams: queryParams
		});

		const {data: jobsByLocationData, isLoading} =
			useKbFetch<IDashboardByLocations>({
				url: `${API_LINKS.DASHBOARD_BY_LOCATION}${queryString}`,
				swrOptions: {
					revalidateOnMount: true
				}
			});

		const {data: yearsOfVacancy} = useKbFetch<string[]>({
			url: API_LINKS.VACANCIES_YEARS
		});
		const jobsByLocationsHeaderInputData: IDashboardFilterByTimeDefaultInputData =
			{
				yearsDropdown: yearsOfVacancy?.slice(1),
				minDate: jobsByLocationData?.minDate
			};
		const {getQueryParamsBasedOnTimeOptions} =
			useDashboardFilterByTimePeriod({
				defaultInputData: jobsByLocationsHeaderInputData || {},
				inputKey: DashboardFilterByTimePeriodInputKeyType.Location
			});
		useEffect(() => {
			const paramsUrl: FieldValues = getQueryParamsBasedOnTimeOptions({
				additionalParams: {locationType},
				searchParams
			});
			if (jobStatus) {
				paramsUrl.jobStatus = jobStatus;
			} else {
				delete paramsUrl.jobStatus;
			}
			setQueryParams(paramsUrl);
		}, [
			dateFrom,
			dateTo,
			yearly,
			timeFrame,
			locationType,
			jobStatus,
			searchParams
		]);

		return {
			jobsByLocationData,
			jobsByLocationsHeaderInputData,
			isLoading,
			isFilterByCountry
		};
	};

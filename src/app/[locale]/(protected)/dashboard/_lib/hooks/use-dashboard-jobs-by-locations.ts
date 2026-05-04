import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {
	IDashboardByLocations,
	IUseDashboardJobsByLocationsResponse
} from '@dashboard/_lib/models/dashboard-jobs-by-locations.interface';
import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {FieldValues, useFormContext, useWatch} from 'react-hook-form';
import {useEffect, useState} from 'react';
import useDashboardFilterLocation from '@dashboard/_lib/hooks/use-dashboard-filter-location';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {LOCATION_KEYS_MAP} from '@dashboard/_lib/constants/constants';
import {useDashboardJobDetails} from '@dashboard/_lib/hooks/dashboard-job-details/use-dashboard-job-details';

export const useDashboardJobsByLocations = (): IUseDashboardJobsByLocationsResponse => {
	const {control} = useFormContext<IDashboardFormData>();
	const searchParams = useSearchParams();
	const [queryParams, setQueryParams] = useState<FieldValues>({
		jobsByCountriesAndCitiesFilter: 'yearly',
		jobs_by_country_year: '2026',
		vacancy_analysis_type: 'country'
	});
	const [timeFrame, dateFrom, dateTo, yearly, locationType, jobStatus] = useWatch({
		control,
		name: [
			'timeFrameLocation',
			'dateFromLocation',
			'dateToLocation',
			'yearlyLocation',
			'locationType',
			'jobStatusLocation'
		]
	});
	const isFilterByCountry = locationType == 'country';
	const queryString = convertSearchParamsToQueryString({
		searchParams: queryParams
	});

	const {data: jobsByLocationData, isLoading} = useKbFetch<IDashboardByLocations>({
		url: `${API_LINKS.DASHBOARD_BY_LOCATION}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});
	const {years_dropdown, min_date} = jobsByLocationData ?? {};
	const {yearsDropdown: jobPostYearsDropdown} = useDashboardJobDetails();
	const mergedYearsDropdown = Array.from(new Set([...(years_dropdown ?? []), ...(jobPostYearsDropdown ?? [])]));

	const jobsByLocationsHeaderInputData: IDashboardFilterByTimeDefaultInputData = {
		yearsDropdown: mergedYearsDropdown.length ? mergedYearsDropdown : undefined,
		minDate: min_date,
		keysMap: LOCATION_KEYS_MAP
	};

	const {getQueryParamsBasedOnTimeOptions} = useDashboardFilterLocation({
		defaultInputData: {keysMap: LOCATION_KEYS_MAP}
	});

	useEffect(() => {
		const paramsUrl: FieldValues = getQueryParamsBasedOnTimeOptions({
			additionalParams: {vacancy_analysis_type: locationType},
			searchParams
		});
		if (JSON.stringify(paramsUrl) !== JSON.stringify(queryParams)) {
			setQueryParams(paramsUrl);
		}
	}, [
		dateFrom,
		dateTo,
		yearly,
		timeFrame,
		locationType,
		jobStatus,
		searchParams,
		getQueryParamsBasedOnTimeOptions,
		queryParams
	]);

	const {jobs_by_country_total_count, total} = jobsByLocationData ?? {};
	const totalCount = jobs_by_country_total_count ?? (typeof total === 'object' ? total?.value : total) ?? 0;

	return {
		jobsByLocationData,
		jobsByLocationsHeaderInputData,
		isLoading,
		isFilterByCountry,
		totalCount
	};
};

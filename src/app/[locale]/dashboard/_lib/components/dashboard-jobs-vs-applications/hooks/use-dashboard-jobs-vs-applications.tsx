import {useViewportSize} from '@mantine/hooks';
import {IDashboardJobsVsApplications} from '@dashboard/_lib/models/dashboard-jobs-vs-applications.interface';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {FieldValues, UseFormWatch} from 'react-hook-form';
import {useEffect, useState} from 'react';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {useSearchParams} from 'next/navigation';
import useDashboardFilterByTimePeriod from '@dashboard/_lib/components/dashboard-filter-by-time-period/hooks/use-dashboard-filter-by-time-period';
import {ORIENTATION} from '@bloovo/web-core/models';
import {SCREEN_BREAK_POINTS_NUMBERS} from '@bloovo/web-core/theme';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

const useDashboardJobsVsApplications = ({
	watch
}: {
	watch: UseFormWatch<IDashboardFormData>;
}): {
	isLoading: boolean;
	orientationDivider: ORIENTATION;
	applicationsStatsData?: IDashboardJobsVsApplications;
	jobsVsApplicationsHeaderInputData: IDashboardFilterByTimeDefaultInputData;
} => {
	const {width} = useViewportSize();
	const orientationDivider =
		SCREEN_BREAK_POINTS_NUMBERS.md < width ? 'vertical' : 'horizontal';
	const searchParams = useSearchParams();
	const [queryParams, setQueryParams] = useState<FieldValues>({
		timeFrame: 'all'
	});

	const [timeFrame, dateTo, dateFrom, yearly] = watch([
		'timeFrameApplication',
		'dateToApplication',
		'dateFromApplication',
		'yearlyApplication'
	]);

	const queryString = convertSearchParamsToQueryString({
		searchParams: queryParams
	});
	const {data: applicationsStatsData, isLoading} =
		useKbFetch<IDashboardJobsVsApplications>({
			url: `${API_LINKS.APPLICATION_STATS}${queryString}`,
			swrOptions: {
				revalidateOnMount: true
			}
		});

	const {data: yearsOfVacancy} = useKbFetch<string[]>({
		url: API_LINKS.VACANCIES_YEARS
	});
	const jobsVsApplicationsHeaderInputData: IDashboardFilterByTimeDefaultInputData =
		{
			yearsDropdown: yearsOfVacancy?.slice(1),
			minDate: applicationsStatsData?.minDate
		};
	const {getQueryParamsBasedOnTimeOptions} = useDashboardFilterByTimePeriod({
		defaultInputData: jobsVsApplicationsHeaderInputData || {},
		inputKey: 'Application'
	});
	useEffect(() => {
		const paramsUrl: FieldValues = getQueryParamsBasedOnTimeOptions({
			searchParams
		});
		setQueryParams(paramsUrl);
	}, [dateFrom, dateTo, yearly, timeFrame, searchParams]);

	return {
		jobsVsApplicationsHeaderInputData,
		orientationDivider,
		applicationsStatsData,
		isLoading
	};
};
export default useDashboardJobsVsApplications;

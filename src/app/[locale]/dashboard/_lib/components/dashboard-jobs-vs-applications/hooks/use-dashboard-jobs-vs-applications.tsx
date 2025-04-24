import {useViewportSize} from '@mantine/hooks';
import {SCREEN_BREAK_POINTS_NUMBERS} from '@core/ui/theme/constants';
import useJbFetch from '@hooks/use-jb-fetch';
import {IDashboardJobsVsApplications} from '@dashboard/_lib/models/dashboard-jobs-vs-applications.interface';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {FieldValues, UseFormWatch} from 'react-hook-form';
import {ORIENTATION} from '@core/models/core.type';
import {useEffect, useState} from 'react';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {useSearchParams} from 'next/navigation';
import useDashboardFilterByTimePeriod from '@dashboard/_lib/components/dashboard-filter-by-time-period/hooks/use-dashboard-filter-by-time-period';
import {convertSearchParamsToQueryString} from '@/core/utils/general';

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
		useJbFetch<IDashboardJobsVsApplications>({
			url: `${API_LINKS.APPLICATION_STATS}${queryString}`,
			swrOptions: {
				revalidateOnMount: true
			}
		});

	const {data: yearsOfVacancy} = useJbFetch<string[]>({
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

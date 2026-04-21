import {useViewportSize} from '@mantine/hooks';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IApplicationsStatsChartData,
	IDashboardJobsVsApplications,
	IStat
} from '@dashboard/_lib/models/dashboard-jobs-vs-applications.interface';
import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import {FieldValues, useFormContext, useWatch} from 'react-hook-form';
import {useEffect, useState} from 'react';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {useSearchParams} from 'next/navigation';
import useDashboardFilterApplication from '@dashboard/_lib/hooks/use-dashboard-filter-application';
import {ORIENTATION} from '@bloovo/web-core/models';
import {SCREEN_BREAK_POINTS_NUMBERS} from '@bloovo/web-core/theme';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {formatDashboardDateParams} from '@dashboard/_lib/utils/dashboard';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getApplicationsStatsChartData} from '@dashboard/_lib/utils/dashboard-jobs-vs-applications';
import {useDashboardJobDetails} from '@dashboard/_lib/hooks/dashboard-job-details/use-dashboard-job-details';

export const useDashboardJobsVsApplications = (): {
	isLoading: boolean;
	orientationDivider: ORIENTATION;
	applicationsStatsData?: IDashboardJobsVsApplications;
	jobsVsApplicationsHeaderInputData: IDashboardFilterByTimeDefaultInputData;
	getChartData: (chartsData: IStat[]) => IApplicationsStatsChartData[];
} => {
	const {control} = useFormContext<IDashboardFormData>();
	const {width} = useViewportSize();
	const orientationDivider = SCREEN_BREAK_POINTS_NUMBERS.md < width ? 'vertical' : 'horizontal';
	const searchParams = useSearchParams();
	const [queryParams, setQueryParams] = useState<FieldValues>({
		time_frame: 'all_time'
	});

	const [timeFrame, dateTo, dateFrom, yearly, quarterly] = useWatch({
		control,
		name: ['timeFrameApplication', 'dateToApplication', 'dateFromApplication', 'yearly', 'quarterly'] as Array<
			keyof IDashboardFormData
		>
	});

	const queryString = convertSearchParamsToQueryString({
		searchParams: Object.fromEntries(
			formatDashboardDateParams(new URLSearchParams(queryParams as Record<string, string>)).entries()
		)
	});

	const {data: rawData, isLoading} = useKbFetch<IDashboardJobsVsApplications>({
		url: `${API_LINKS.APPLICATION_STATS}${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	const {jobs_vs_applications, years_dropdown, min_date} = rawData ?? {};
	const applicationsStatsData: IDashboardJobsVsApplications | undefined = jobs_vs_applications || rawData;

	const {yearsDropdown: jobPostYearsDropdown} = useDashboardJobDetails();

	const mergedYearsDropdown = Array.from(
		new Set([...(years_dropdown ?? applicationsStatsData?.years_dropdown ?? []), ...(jobPostYearsDropdown ?? [])])
	);

	const jobsVsApplicationsHeaderInputData: IDashboardFilterByTimeDefaultInputData = {
		yearsDropdown: mergedYearsDropdown.length ? mergedYearsDropdown : undefined,
		minDate: min_date ?? applicationsStatsData?.min_date,
		keysMap: {
			timeFrame: 'time_frame',
			dateFrom: 'custom_from',
			dateTo: 'custom_to',
			yearly: 'year'
		}
	};
	const {getQueryParamsBasedOnTimeOptions} = useDashboardFilterApplication({
		defaultInputData: jobsVsApplicationsHeaderInputData || {}
	});

	useEffect(() => {
		const paramsUrl: FieldValues = getQueryParamsBasedOnTimeOptions({
			searchParams
		});
		if (JSON.stringify(paramsUrl) !== JSON.stringify(queryParams)) {
			setQueryParams(paramsUrl);
		}
	}, [dateFrom, dateTo, yearly, quarterly, timeFrame, searchParams, getQueryParamsBasedOnTimeOptions, queryParams]);

	return {
		jobsVsApplicationsHeaderInputData,
		orientationDivider,
		applicationsStatsData,
		isLoading,
		getChartData: (chartsData) => getApplicationsStatsChartData({chartsData})
	};
};

export default useDashboardJobsVsApplications;

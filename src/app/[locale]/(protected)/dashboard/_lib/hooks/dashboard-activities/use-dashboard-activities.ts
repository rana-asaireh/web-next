import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {useForm, UseFormReturn} from 'react-hook-form';
import {IDashboardActivities} from '@dashboard/_lib/models/dashboard-activities.interface';
import {useState} from 'react';
import {excludeKeysFormSearchParams} from '@bloovo/web-core/utils';
import {formatDashboardDateParams} from '@dashboard/_lib/utils/dashboard';

export const useDashboardActivities = (): {
	dashboardActivitiesData?: IDashboardActivities;
	isLoading: boolean;
	methods: UseFormReturn<{activity_days_limit: string}>;
	currentPage: number;
	handlePageChange: ({page}: {page: number}) => void;
} => {
	const [currentPage, setCurrentPage] = useState(1);
	const getDefaultValues = () => {
		return {
			activity_days_limit: '1'
		};
	};
	const methods = useForm({
		defaultValues: getDefaultValues()
	});
	const searchParams = useSearchParams();
	const searchParamsExcluded = excludeKeysFormSearchParams({
		searchParams,
		excludedKeys: ['timeFrame', 'dateFrom', 'dateTo', 'yearly', 'page', 'activity_days_limit']
	});
	const queryString = formatDashboardDateParams(
		new URLSearchParams({
			...searchParamsExcluded,
			activity_days_limit: methods.watch('activity_days_limit'),
			page: currentPage.toString()
		})
	).toString();

	const {data: dashboardActivitiesData, isLoading} = useKbFetch<IDashboardActivities>({
		url: `${API_LINKS.DASHBOARD_ACTIVITIES}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	const handlePageChange = ({page}: {page: number}) => {
		setCurrentPage(page);
	};

	return {
		dashboardActivitiesData,
		isLoading,
		methods,
		currentPage,
		handlePageChange
	};
};

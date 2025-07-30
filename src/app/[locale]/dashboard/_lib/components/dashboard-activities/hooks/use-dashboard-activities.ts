import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {useForm, UseFormReturn} from 'react-hook-form';
import {IDashboardActivities} from '@dashboard/_lib/models/dashboard-activities.interface';
import {useState} from 'react';

export const useDashboardActivities = (): {
	dashboardActivitiesData?: IDashboardActivities;
	isLoading: boolean;
	methods: UseFormReturn<{timeRange: string}>;
	currentPage: number;
	handlePageChange: ({page}: {page: number}) => void;
} => {
	const [currentPage, setCurrentPage] = useState(1);
	const getDefaultValues = () => {
		return {
			timeRange: '24Hours'
		};
	};
	const methods = useForm({
		defaultValues: getDefaultValues()
	});
	const searchParams = useSearchParams();
	const queryString = new URLSearchParams({
		...Object.fromEntries(searchParams),
		timeRange: methods.watch('timeRange'),
		page: currentPage.toString()
	}).toString();

	const {data: dashboardActivitiesData, isLoading} =
		useKbFetch<IDashboardActivities>({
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

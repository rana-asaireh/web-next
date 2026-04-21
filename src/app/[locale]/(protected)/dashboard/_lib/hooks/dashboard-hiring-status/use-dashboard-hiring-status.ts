import {useSearchParams} from 'next/navigation';
import {useFormContext, useWatch} from 'react-hook-form';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardHiringStatus,
	IUseDashboardHiringStatus
} from '@dashboard/_lib/models/dashboard-hiring-status.interface';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {formatDashboardDateParams} from '@dashboard/_lib/utils/dashboard';

export const useDashboardHiringStatus = (): IUseDashboardHiringStatus => {
	const searchParams = useSearchParams();
	const {control} = useFormContext<IDashboardFormData>();
	const templateId = useWatch({control, name: 'hiring_status_stage_template'});

	const baseParams = formatDashboardDateParams(new URLSearchParams(Array.from(searchParams?.entries() || [])));
	if (templateId) {
		baseParams.set('hiring_status_stage_template', templateId);
	}
	const queryString = baseParams.toString();

	const {data: hiringStatusData, isLoading} = useKbFetch<IDashboardHiringStatus>({
		url: `${API_LINKS.CURRENT_HIRING_STATUS}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	return {
		hiringStatusData,
		isLoading
	};
};

export default useDashboardHiringStatus;

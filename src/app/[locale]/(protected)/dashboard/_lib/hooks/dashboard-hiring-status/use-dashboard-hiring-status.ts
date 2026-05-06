import {useSearchParams} from 'next/navigation';
import {useFormContext, useWatch} from 'react-hook-form';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardHiringStatus,
	IUseDashboardHiringStatus
} from '@dashboard/_lib/models/dashboard-hiring-status.interface';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {cloneSearchParams} from '@core-adapter/_lib/utils/general';

export const useDashboardHiringStatus = (): IUseDashboardHiringStatus => {
	const searchParams = useSearchParams();
	const {control} = useFormContext<IDashboardFormData>();
	const templateId = useWatch({control, name: 'hiring_status_stage_template'});

	const baseParams = cloneSearchParams({searchParams});
	if (templateId) {
		baseParams.set('hiring_status_stage_template', templateId);
	}
	const queryString = baseParams.toString();

	const {data: hiringStatusData, isLoading} = useKbFetch<IDashboardHiringStatus>({
		url: `${API_LINKS.CURRENT_HIRING_STATUS}?${queryString}`
	});

	return {
		hiringStatusData,
		isLoading
	};
};

export default useDashboardHiringStatus;

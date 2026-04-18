import {useSearchParams} from 'next/navigation';
import {useFormContext, useWatch} from 'react-hook-form';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardLastStageStatus,
	IUseDashboardLastStageStatus
} from '@dashboard/_lib/models/dashboard-hiring-status.interface';
import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';
import {buildLastStageStatusQueryString} from '@dashboard/_lib/utils/dashboard-hiring-status';

const useDashboardLastStageStatus = (): IUseDashboardLastStageStatus => {
	const searchParams = useSearchParams();
	const {control} = useFormContext<IDashboardFormData>();
	const templateId = useWatch({control, name: 'last_stage_status_template'});

	const queryString = buildLastStageStatusQueryString({
		searchParams: searchParams ? new URLSearchParams(searchParams.toString()) : new URLSearchParams(),
		templateId: templateId as string
	});

	const {data: lastStageStatusData, isLoading} = useKbFetch<IDashboardLastStageStatus>({
		url: `${API_LINKS.LAST_STAGE_STATUS}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	return {
		lastStageStatusData,
		isLoading
	};
};

export default useDashboardLastStageStatus;

'use client';

import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {IDashboardProcessLogEntry} from '@dashboard/_lib/models/dashboard-activities.interface';

export const useDashboardProcessLogs = ({
	applicationId
}: {
	applicationId?: string;
}): {
	processLogs: IDashboardProcessLogEntry[];
	isLoading: boolean;
} => {
	const url = applicationId ? API_LINKS.PROCESS_LOGS.replace('{id}', applicationId) : '';

	const {data, isLoading} = useKbFetch<IDashboardProcessLogEntry[]>({
		url,
		shouldHitApi: !!url
	});

	return {processLogs: data ?? [], isLoading};
};

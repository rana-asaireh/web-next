import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IProcessLog} from '../models/process-logs.interface';
import useJbFetch from '@hooks/use-jb-fetch';

export const useProcessLogs = ({
	applicationId
}: {
	applicationId?: string;
}): {
	loadingProcessLog: boolean;
	processLogs: IProcessLog[] | null;
	error: string | null;
} => {
	// Build the URL dynamically based on applicationId
	const fetchUrl = applicationId
		? `${HIRING_PROCESS_API_LINKS.PROCESS_LOGS}`.replace(
			'{application-id}',
				applicationId as string
		)
		: '';

	// Use the useJbFetch hook to trigger the fetch
	const {
		data,
		error,
		isLoading: loadingProcessLog
	} = useJbFetch<IProcessLog[]>({url: fetchUrl});

	return {
		processLogs: data || null,
		error: error?.message || null,
		loadingProcessLog: loadingProcessLog && !error
	};
};

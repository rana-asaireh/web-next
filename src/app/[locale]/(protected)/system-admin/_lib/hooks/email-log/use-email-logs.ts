import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {EMAIL_LOG_APIS} from '@system-admin/_lib/constants/apis';
import {useSearchParams} from 'next/navigation';
import {IEmailLogList, IUseEmailLogsReturn} from '@system-admin/_lib/models/email-log.interface';

export const useEmailLogs = (): IUseEmailLogsReturn => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();
	const apiUrl = `${EMAIL_LOG_APIS.GET_EMAIL_LOGS}?${queryString}`;
	const {
		data: emailLogsData,
		error: emailLogsError,
		isLoading: isLoadingEmailLogs
	} = useKbFetch<IEmailLogList>({
		url: apiUrl
	});

	return {
		emailLogsData,
		isLoadingEmailLogs,
		emailLogsError
	};
};

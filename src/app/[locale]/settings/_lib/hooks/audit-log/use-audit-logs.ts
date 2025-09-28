'use client';

import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IAuditLog,
	IAuditLogQueryParams
} from '../../models/audit-log.interface';
import {AUDIT_LOG_LINKS} from '../../constants/api';
import {IUseKbFetchResponse} from '@bloovo/web-core/models';

interface IUseAuditLogsParams {
	queryParams?: IAuditLogQueryParams;
	shouldHitApi?: boolean;
}

export const useAuditLogs = ({
	queryParams = {},
	shouldHitApi = true
}: IUseAuditLogsParams = {}): IUseKbFetchResponse<IAuditLog[]> => {
	const buildQueryString = (params: IAuditLogQueryParams): string => {
		const searchParams = new URLSearchParams();

		Object.entries(params).forEach(([key, value]) => {
			if (value !== undefined && value !== null && value !== '') {
				searchParams.append(key, String(value));
			}
		});

		const queryString = searchParams.toString();

		return queryString ? `?${queryString}` : '';
	};

	const queryString = buildQueryString(queryParams);
	const url = `${AUDIT_LOG_LINKS.GET_AUDIT_LOGS}${queryString}`;

	return useKbFetch<IAuditLog[]>({
		url,
		shouldHitApi
	});
};

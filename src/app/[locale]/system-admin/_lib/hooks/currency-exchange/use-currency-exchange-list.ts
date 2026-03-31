'use client';

import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import type {Errors} from '@bloovo/web-core/models';
import {CURRENCY_EXCHANGE_APIS} from '@system-admin/_lib/constants/apis';
import type {ICurrencyExchangeListResponse} from '@system-admin/_lib/models/currency-exchange.interface';

export const useCurrencyExchangeList = (): {
	data?: ICurrencyExchangeListResponse;
	isLoading: boolean;
	error?: Errors | null;
	queryString: string;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	if (!params.get('filter')) params.append('filter', 'active');
	const queryString = params.toString();

	const {data, isLoading, error} = useKbFetch<ICurrencyExchangeListResponse>({
		url: `${CURRENCY_EXCHANGE_APIS.GET_ALL}?${queryString}`
	});

	return {data, isLoading, error, queryString};
};

'use client';

import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {CURRENCY_EXCHANGE_APIS} from '@system-admin/_lib/constants/apis';
import {
	ICurrencyExchangeListResponse,
	IUseCurrencyExchangeListReturn
} from '@system-admin/_lib/models/currency-exchange.interface';

export const useCurrencyExchangeList = (): IUseCurrencyExchangeListReturn => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();
	const {data, isLoading, error} = useKbFetch<ICurrencyExchangeListResponse>({
		url: `${CURRENCY_EXCHANGE_APIS.GET_ALL_CURRENCY_EXCHANGE}?${queryString}`
	});

	return {data, isLoading, error, queryString};
};

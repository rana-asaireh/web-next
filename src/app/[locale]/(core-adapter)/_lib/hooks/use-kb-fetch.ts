'use client';

import useSWR from 'swr';
import {useKbFetch as useKbFetchCore} from '@bloovo/web-core/hooks';
import {IUseKbFetchPayload, IUseKbFetchResponse} from '@bloovo/web-core/models';
/**
 * Fetches data from the specified URL using core JB Fetch utility.
 * This custom hooks will be for get request on client side, if we are not able to do the request on server side
 *
 * @param {string} url - The URL to fetch data from.
 * @param {IFetchOptions} options - Additional options for the fetch request.
 * @param shouldHitApi - Boolean used to not hit API.
 * @param swrOptions - SWR additional Options.
 * @returns {IUseKbFetchResponse<unknown>} - An object containing the fetched data and any error that occurred.
 */

const useKbFetch = <T>({
	url,
	options = {},
	shouldHitApi = true,
	swrOptions
}: Omit<IUseKbFetchPayload, 'useSWR'>): IUseKbFetchResponse<T> => {
	return useKbFetchCore<T>({
		url,
		options,
		shouldHitApi,
		swrOptions: {keepPreviousData: true, ...swrOptions},
		useSWR
	});
};

export default useKbFetch;

'use client';

import {useMemo, useState, useCallback} from 'react';
import {useParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {
	ILookups,
	ILookup,
	IUseCountryDependentLookupsProps,
	IUseCountryDependentLookupsReturn,
	IDependentLookupUrlGeneratingProps
} from '@settings/_lib/models/lookups.interface';
import {BASE_LOOKUPS_API_LINK} from '@settings/_lib/constants/api';
import {LookupsType, LookupsValues} from '@settings/_lib/models/lookups.type';
import {COUNTRIES_LOOKUP_KEY} from '@settings/_lib/constants/lookups.constant';

/**
 * `useCountryDependentLookups`
 *
 * A custom hook that manages fetching and selecting country-based lookups
 * (e.g., countries → cities/universities). It:
 * - Fetches the list of available countries.
 * - Handles selecting a country.
 * - Dynamically builds and fetches the dependent list (cities/universities)
 *   based on the selected country.
 * - Normalizes query params (page, search, status) for consistent API calls.
 *
 * Returns countries, dependent lookups, loading states, pagination info,
 * selected values, and helper callbacks.
 */

const useCountryDependentLookups = ({
	searchParams,
	dependentMode,
	customPageKey,
	customSearchKey,
	customStatusKey,
	t
}: IUseCountryDependentLookupsProps): IUseCountryDependentLookupsReturn => {
	const {lookupType} = useParams<{lookupType: LookupsType}>() ?? {};

	const queryString = convertSearchParamsToQueryString({searchParams});
	const [selectedCountry, setSelectedCountry] = useState<{
		item: ILookup | null;
	}>({item: null});
	const [selectedLookupValue, setSelectedLookupValue] =
		useState<LookupsValues | null>(COUNTRIES_LOOKUP_KEY);

	/**
	 * Builds a base lookup URL with standard query parameters.
	 *
	 * @param basePath - API base endpoint (e.g. `${BASE_LOOKUPS_API_LINK}/countries`)
	 * @param lookupType - Lookup type (e.g. 'job_post')
	 * @param defaultSort - Sort order, defaults to `${lookupType}:asc`
	 * @param defaultPage - Default page number, defaults to '1'
	 */
	const buildLookupUrlBase = ({
		basePath,
		lookupType,
		defaultSort,
		defaultPage = '1'
	}: {
		basePath: string;
		lookupType: string;
		defaultSort?: string;
		defaultPage?: string;
	}): {basePath: string; params: URLSearchParams} => {
		const params = new URLSearchParams({
			type: lookupType,
			sort: defaultSort ?? `${lookupType}:asc`,
			page: defaultPage
		});

		return {basePath, params};
	};

	/**
	 * Merges an existing query string into URLSearchParams.
	 *
	 * - Safely handles query strings with or without a leading '?'
	 * - Replaces duplicate keys (latest wins)
	 * - Keeps everything URL-safe
	 */
	const mergeQueryStringIntoParams = ({
		params,
		queryString
	}: {
		params: URLSearchParams;
		queryString?: string;
	}) => {
		if (!queryString) return;

		const query = new URLSearchParams(
			queryString.startsWith('?') ? queryString.slice(1) : queryString
		);

		query.forEach((value, key) => params.set(key, value));
	};

	const countriesListUrl = useMemo(() => {
		if (!lookupType) return '';

		const {basePath, params} = buildLookupUrlBase({
			basePath: `${BASE_LOOKUPS_API_LINK}/countries`,
			lookupType
		});

		mergeQueryStringIntoParams({params, queryString});

		return decodeURIComponent(`${basePath}?${params.toString()}`);
	}, [lookupType, queryString]);

	const {
		data: countriesData,
		isLoading: countriesLoading,
		error: countriesError
	} = useKbFetch<ILookups>({
		url: countriesListUrl,
		shouldHitApi: true
	});

	const countries = countriesData?.docs ?? [];

	/**
	 * Remaps a query parameter from a custom key to a standardized target key.
	 *
	 * Example:
	 *   remapParam({ params, key: "cities_page", targetKey: "page" });
	 *   - Removes any existing "page"
	 *   - Checks if "cities_page" exists
	 *   - If found, deletes "cities_page" and sets its value to "page"
	 *
	 * This ensures the final query string always uses the standard targetKey
	 * while safely handling duplicates or conflicts.
	 */
	const remapParam = ({
		params,
		key,
		targetKey
	}: {
		params: URLSearchParams;
		key: string;
		targetKey: string;
	}) => {
		// always remove the generic key first
		params.delete(targetKey);

		const value = params.get(key);
		if (value) {
			params.delete(key);
			params.set(targetKey, value);
		}
	};

	// Helper method to generate the dependent lookup URL
	const generateDependentLookupUrl = ({
		selectedId,
		dependentMode,
		lookupType,
		queryString,
		customPageKey,
		customSearchKey,
		customStatusKey
	}: IDependentLookupUrlGeneratingProps): string => {
		if (!selectedId) return '';

		const {basePath, params} = buildLookupUrlBase({
			basePath: `${BASE_LOOKUPS_API_LINK}/${dependentMode}`,
			lookupType
		});
		params.set('country', selectedId);

		if (queryString) {
			const query = new URLSearchParams(
				queryString.startsWith('?') ? queryString.slice(1) : queryString
			);

			// --- Remove standard keys if they already exist in the query ---
			['page', 'term', 'record_status'].forEach((key) =>
				query.delete(key)
			);

			// --- Remap possible custom keys to the standard ones ---
			remapParam({
				params: query,
				key: customPageKey as string,
				targetKey: 'page'
			});
			remapParam({
				params: query,
				key: customSearchKey as string,
				targetKey: 'term'
			});
			remapParam({
				params: query,
				key: customStatusKey as string,
				targetKey: 'record_status'
			});

			mergeQueryStringIntoParams({params, queryString: query.toString()});
		}

		return decodeURIComponent(`${basePath}?${params.toString()}`);
	};

	// Dependent list (cities/universities) – loaded when a country is selected
	const selectedId = selectedCountry?.item?._id;
	const dependentLookupUrl = useMemo(() => {
		return generateDependentLookupUrl({
			selectedId,
			dependentMode,
			lookupType,
			queryString,
			customPageKey,
			customSearchKey,
			customStatusKey
		});
	}, [
		selectedId,
		dependentMode,
		lookupType,
		queryString,
		customPageKey,
		customSearchKey,
		customStatusKey
	]);

	const {data: dependentData, isLoading: dependentLoading} =
		useKbFetch<ILookups>({
			url: dependentLookupUrl,
			shouldHitApi: !!selectedId,
			swrOptions: {
				revalidateOnMount: true,
				revalidateIfStale: true,
				dedupingInterval: 0
			}
		});

	const dependentDocs = dependentData?.docs ?? [];

	// Titles of 2 sides in country/city or country/university list
	const leftTitle = t('country');
	const rightTitle = dependentMode === 'cities' ? t('city') : t('university');

	const onSelectCountry = useCallback(({item}: {item: ILookup}) => {
		setSelectedCountry({item});
	}, []);

	return {
		countries,
		countriesLoading,
		countriesError,
		countriesPages: countriesData?.pages,
		countriesPage: countriesData?.page,
		leftTitle,
		dependentDocs,
		dependentLoading,
		dependentPages: dependentData?.pages,
		dependentPage: dependentData?.page,
		rightTitle,
		selectedCountry,
		queryString,
		selectedLookupValue,
		setSelectedLookupValue,
		onSelectCountry
	};
};

export default useCountryDependentLookups;

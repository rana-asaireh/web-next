'use client';

import {useMemo, useState, useCallback, useEffect} from 'react';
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
import {BASE_LOOKUPS_API_LINK} from '../constants/api';
import {LookupsType, LookupsValues} from '../models/lookups.type';
import {COUNTRIES_LOOKUP_KEY} from '../constants/lookups.constant';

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

	const countriesListUrl = useMemo(() => {
		const base = `${BASE_LOOKUPS_API_LINK}/countries?type=${lookupType}&sort=${lookupType}:asc`;

		return queryString ? `${base}&${queryString.slice(1)}` : base;
	}, [lookupType, queryString]);

	useEffect(() => {
		setSelectedCountry({item: null});
	}, [queryString]);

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

		const base = `${BASE_LOOKUPS_API_LINK}/${dependentMode}?type=${lookupType}&country=${selectedId}&sort=${lookupType}:asc`;

		if (!queryString) return base;

		const params = new URLSearchParams(queryString);

		// remap customPageKey -> page
		remapParam({params, key: customPageKey as string, targetKey: 'page'});

		// remap customSearchKey -> search
		remapParam({
			params,
			key: customSearchKey as string,
			targetKey: 'term'
		});

		// remap customStatusKey -> record_status
		remapParam({
			params,
			key: customStatusKey as string,
			targetKey: 'record_status'
		});

		const finalQuery = params.toString();

		return finalQuery ? `${base}&${finalQuery}` : base;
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
			shouldHitApi: !!selectedId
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

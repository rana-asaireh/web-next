'use client';

import {useMemo, useState, useCallback} from 'react';
import {useParams} from 'next/navigation';
import {normalizeString} from '@core-adapter/_lib/utils/general';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {
	IDropdownLookups,
	IElasticHit,
	IUseCountryDependentLookupsReturn
} from '@settings/_lib/models/lookups.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {SETTINGS_LOOKUPS_API_LINKS} from '../constants/api';

const useCountryDependentLookups = ({
	searchParams,
	dependentMode,
	pageKey,
	searchKey,
	statusKey,
	t
}: {
	searchParams: Record<string, string | string[]>;
	dependentMode: string;
	pageKey?: string;
	searchKey?: string;
	statusKey?: string;
	t: ITranslateFunction;
}): IUseCountryDependentLookupsReturn => {
	const {lookupType} = useParams() ?? {};
	const typeParam = (() => {
		const base = normalizeString({text: (lookupType as string) || ''});
		// If you always want universities to use job_seeker:
		if (dependentMode === 'universities') return 'job_seeker';

		return base || 'job_seeker';
	})();

	const queryString = convertSearchParamsToQueryString({searchParams});
	const [selectedCountry, setSelectedCountry] = useState<{
		item: IElasticHit | null;
	}>({item: null});
	const [selectedLookupValue, setSelectedLookupValue] = useState<
		string | null
	>(null);

	// Countries list
	const countriesUrl = useMemo(() => {
		const base = `${SETTINGS_LOOKUPS_API_LINKS.GET_LOOKUPS}/countries?type=${typeParam}`;

		return queryString ? `${base}&${queryString.slice(1)}` : base;
	}, [typeParam, queryString]);

	const {
		data: countriesData,
		isLoading: countriesLoading,
		error: countriesError
	} = useKbFetch<IDropdownLookups>({
		url: countriesUrl,
		shouldHitApi: true
	});

	const countries = countriesData?.docs ?? [];

	// Dependent list (cities/universities) – loaded when a country is selected
	const selectedId = selectedCountry?.item?._id;
	const dependentUrl = useMemo(() => {
		if (!selectedId) return '';

		const base = `${SETTINGS_LOOKUPS_API_LINKS.GET_LOOKUPS}/${dependentMode}?type=${typeParam}&country=${selectedId}`;

		if (!queryString) return base;

		// Parse the query string safely
		const params = new URLSearchParams(queryString);

		// Remove generic page (avoid conflicts)
		params.delete('page');

		// Extract custom page key (like cities_page)
		const customPage = params.get(pageKey as string);
		if (customPage) {
			params.delete(pageKey as string);
			params.set('page', customPage);
		}

		// Remove generic search then map custom searchKey -> search
		params.delete('search');
		const customSearch = params.get(searchKey as string);
		if (customSearch) {
			params.delete(searchKey as string);
			params.set('search', customSearch);
		}

		// Remove generic record_status then map custom statusKey -> record_status
		params.delete('record_status');
		const customStatus = params.get(statusKey as string);
		if (customStatus) {
			params.delete(statusKey as string);
			params.set('record_status', customStatus);
		}

		const finalQuery = params.toString();

		return finalQuery ? `${base}&${finalQuery}` : base;
	}, [
		selectedId,
		dependentMode,
		typeParam,
		queryString,
		pageKey,
		searchKey,
		statusKey
	]);

	const {data: dependentData, isLoading: dependentLoading} =
		useKbFetch<IDropdownLookups>({
			url: dependentUrl,
			shouldHitApi: !!selectedId
		});

	const dependent = dependentData?.docs ?? [];

	// Titles
	const leftTitle = t?.('country') ?? 'Country';
	const rightTitle =
		dependentMode === 'cities'
			? (t?.('city') ?? 'City')
			: (t?.('university') ?? 'University');

	const onSelectCountry = useCallback(({item}: {item: IElasticHit}) => {
		setSelectedCountry({item});
	}, []);

	return {
		countries,
		countriesLoading,
		countriesError,
		countriesPages: countriesData?.pages,
		countriesPage: countriesData?.page,
		leftTitle,
		dependent,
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

'use client';

import {ReactNode, use} from 'react';
import CountriesLookupWrapper from '@settings/_lib/components/lookups/countries-lookup-wrapper/countries-lookup-wrapper';
import {
	CITIES_LOOKUP_KEY,
	COUNTRIES_LOOKUP_KEY
} from '@settings/_lib/constants/lookups.constant';

const CustomLookupsPage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	return (
		<CountriesLookupWrapper
			searchParams={use(props.searchParams)}
			lookupValue={COUNTRIES_LOOKUP_KEY}
			dependentMode={CITIES_LOOKUP_KEY}
			title="country"
			customPageKey="cities_page"
			customSearchKey="cities_search"
			customStatusKey="cities_status"
		/>
	);
};

export default CustomLookupsPage;

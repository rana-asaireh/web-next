'use client';

import {ReactNode, use} from 'react';
import CountriesLookupWrapper from '@settings/_lib/components/lookups/countries-lookup-wrapper/countries-lookup-wrapper';
import {UNIVERSITIES_LOOKUP_KEY} from '@settings/_lib/constants/lookups.constant';

const CustomLookupsPage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	return (
		<CountriesLookupWrapper
			searchParams={use(props.searchParams)}
			lookupValue={UNIVERSITIES_LOOKUP_KEY}
			dependentMode={UNIVERSITIES_LOOKUP_KEY}
			title="university"
			withActions={false}
			customPageKey="universities_page"
			customSearchKey="universities_search"
			customStatusKey="universities_status"
		/>
	);
};

export default CustomLookupsPage;

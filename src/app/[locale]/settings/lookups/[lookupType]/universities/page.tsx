'use client';

import {ReactNode, use} from 'react';
import CountriesLookupWrapper from '@settings/_lib/components/lookups/countries-lookup-wrapper/countries-lookup-wrapper';

const CustomLookupsPage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): ReactNode => {
	return (
		<CountriesLookupWrapper
			searchParams={use(props.searchParams)}
			lookupValue="universities"
			dependentMode="universities"
			title="university"
			withActions={false}
		/>
	);
};

export default CustomLookupsPage;

import useLookupFetch from '@core/ui/components/jb-inputs/jb-lookup/hooks/use-lookup-fetch';
import {IJbSelect} from '@core/ui/components/jb-inputs/jb-select/models/jb-select.interface';
import {useEffect, useState} from 'react';
import {IJbOption} from '@core/ui/components/models/input-base.interface';
import {ILookupPayload} from '@core/ui/components/jb-inputs/jb-lookup/models/lookup.interface';
import {useLocale} from 'next-intl';
import {LOOKUP_TYPES} from '@core/ui/components/jb-inputs/jb-lookup/constants/constants';

const useLookupOptionsFormatter = ({
	schema,
	dependentFieldValue,
	searchValue
}: {
	schema: IJbSelect;
	dependentFieldValue: string;
	searchValue: string;
}): {
	error: Error | null;
	options: IJbOption[];
	isLoading: boolean;
} => {
	const [options, setOptions] = useState(schema.options);
	const locale = useLocale().toUpperCase();
	const {data, error, isLoading} = useLookupFetch<ILookupPayload>({
		lookupCallApi: schema.lookup,
		dependentFieldValue,
		searchValue
	});
	useEffect(() => {
		if (data && 'docs' in data && Array.isArray(data?.docs)) {
			const newOptions = data?.docs?.map(({_id, name, translations}) => ({
				id: _id,
				value: _id,
				label:
					translations?.[locale]?.[
						schema.lookup?.type ?? LOOKUP_TYPES.JOB_POST
					] || name
			}));
			setOptions(newOptions || []);
		} else if (!dependentFieldValue) {
			setOptions([]);
		}
	}, [locale, data, schema.lookup?.type]);

	return {
		error,
		options,
		isLoading
	};
};
export default useLookupOptionsFormatter;

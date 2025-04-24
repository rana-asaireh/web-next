import {ILookup} from '@core/ui/components/jb-inputs/jb-lookup/models/lookup.interface';
import {LOOKUP_TYPES} from '@core/ui/components/jb-inputs/jb-lookup/constants/constants';
import useJbFetch from '@hooks/use-jb-fetch';

const getDependentKeyName = ({dependentKey}: {dependentKey?: string}) => {
	if (dependentKey && dependentKey.includes('.')) {
		const splittedKey = dependentKey.split('.');

		return splittedKey[splittedKey.length - 1];
	} else {
		return dependentKey;
	}
};

const useLookupFetch = <T>({
	lookupCallApi,
	dependentFieldValue,
	searchValue
}: ILookup): {data?: T[]; error: Error | null; isLoading: boolean} => {
	const type = lookupCallApi?.type ?? LOOKUP_TYPES.JOB_POST;
	searchValue = searchValue ?? '';
	const dependentKey =
		lookupCallApi?.dependentPreferredKey || lookupCallApi?.dependentKey;
	const dependentKeyName = getDependentKeyName({dependentKey});
	// Only proceed with fetch if the criteria are met
	const queryParams = {
		...(dependentFieldValue &&
			dependentKeyName &&
			lookupCallApi?.dependentKey && {
			[dependentKeyName]: dependentFieldValue
		}),
		type,
		search: searchValue
	};
	const searchParams = new URLSearchParams(queryParams);

	const url = `${lookupCallApi?.key}?${searchParams.toString()}`;

	const {data, isLoading, error} = useJbFetch<T[]>({
		url,
		shouldHitApi: !(
			!lookupCallApi ||
			(lookupCallApi!.dependentKey && !dependentFieldValue)
		)
	});

	return {
		data,
		error,
		isLoading
	};
};

export default useLookupFetch;

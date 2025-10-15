import {useSWRConfig} from 'swr';

export const useSwrConfigs = (): {
	getMatchedKeys: ({
		keysToRevalidate
	}: {
		keysToRevalidate: string[];
	}) => string[];
} => {
	const {cache} = useSWRConfig();

	const getMatchedKeys = ({
		keysToRevalidate
	}: {
		keysToRevalidate: string[];
	}): string[] => {
		const matchedKeys: string[] = [];

		for (const key of Array.from(cache.keys())) {
			if (
				typeof key === 'string' &&
				keysToRevalidate.some((k) => key.includes(k))
			) {
				matchedKeys.push(key);
			}
		}

		return matchedKeys;
	};

	return {getMatchedKeys};
};

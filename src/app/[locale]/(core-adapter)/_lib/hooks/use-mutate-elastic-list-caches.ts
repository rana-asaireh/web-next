'use client';

import {useSWRConfig} from 'swr';

interface IResponseListLike<TItem> {
	docs?: TItem[];
	limit?: number;
	totalDocs?: number;
}

type TSwrCacheLike = {
	keys: () => IterableIterator<string>;
};

export interface IMutateElasticListCachesOptions<TItem, TList extends IResponseListLike<TItem>> {
	/**
	 * The base API key used in SWR keys (usually the list endpoint path),
	 * for example: `/dynamic-documents`.
	 */
	baseApiKey: string;
	/** The updated item you want to reflect in cached lists. */
	updatedItem: TItem;
	/** Used to match and update/remove/insert the item in lists. */
	getItemId: ({item}: {item: TItem}) => string;
	/**
	 * Whether a cached list should include the item given the list "status" derived from its SWR key.
	 * Example statuses: `active | deleted | all`.
	 */
	shouldIncludeItem: ({status, item}: {status: string; item: TItem}) => boolean;
	/**
	 * Extracts the status filter value from a cached SWR key.
	 * Defaults to reading `status` query param and falling back to `active`.
	 */
	getStatusFromKey?: ({key}: {key: string}) => string;
	/**
	 * Maximum docs count to keep for a single cached list response.
	 * Defaults to: `list.limit || 10`.
	 */
	getMaxDocs?: ({list}: {list: TList}) => number;
	/**
	 * If provided, revalidates this exact list key after cache updates.
	 * Useful for pagination to "fill the gap" after delete/restore without revalidating all lists.
	 */
	currentListKeyToRevalidate?: string;
}

const getQueryParamFromKey = ({key, paramName}: {key: string; paramName: string}): string | null => {
	const queryString = key.split('?')[1] || '';
	const params = new URLSearchParams(queryString);

	return params.get(paramName);
};

const getDefaultStatusFromKey = ({key}: {key: string}): string => {
	return getQueryParamFromKey({key, paramName: 'status'}) || 'active';
};

const getCachedListKeys = ({cache, baseApiKey}: {cache: TSwrCacheLike; baseApiKey: string}): string[] => {
	return Array.from(cache.keys()).filter((key): key is string => typeof key === 'string' && key.includes(baseApiKey));
};

const getUpdatedDocs = <TItem>({
	existingDocs,
	updatedItem,
	getItemId,
	shouldInclude,
	maxDocs
}: {
	existingDocs: TItem[];
	updatedItem: TItem;
	getItemId: ({item}: {item: TItem}) => string;
	shouldInclude: boolean;
	maxDocs: number;
}): {nextDocs: TItem[]; totalDocsDelta: number} => {
	const updatedItemId = getItemId({item: updatedItem});
	const existingIndex = existingDocs.findIndex((item) => getItemId({item}) === updatedItemId);
	const isInList = existingIndex >= 0;

	if (isInList && !shouldInclude) {
		return {
			nextDocs: existingDocs.filter((item) => getItemId({item}) !== updatedItemId),
			totalDocsDelta: -1
		};
	}

	if (isInList && shouldInclude) {
		return {
			nextDocs: existingDocs.map((item) => (getItemId({item}) === updatedItemId ? updatedItem : item)),
			totalDocsDelta: 0
		};
	}

	if (!isInList && shouldInclude) {
		return {
			nextDocs: [updatedItem, ...existingDocs].slice(0, maxDocs),
			totalDocsDelta: 1
		};
	}

	return {
		nextDocs: existingDocs,
		totalDocsDelta: 0
	};
};

/**
 * Returns a helper to optimistically update cached "elastic-like" list responses in SWR.
 *
 * Typical use case: after delete/restore, move an item across cached lists depending on `status=active|deleted|all`
 * without globally revalidating all SWR keys.
 */
export const useMutateElasticListCaches = (): {
	mutateElasticListCaches: <TItem, TList extends IResponseListLike<TItem>>(
		options: IMutateElasticListCachesOptions<TItem, TList>
	) => Promise<void>;
} => {
	const {cache, mutate} = useSWRConfig();

	/**
	 * Optimistically updates all cached list keys that include `baseApiKey`.
	 * It removes/inserts/updates `updatedItem` depending on the key-derived `status`.
	 */
	const mutateElasticListCaches = async <TItem, TList extends IResponseListLike<TItem>>({
		baseApiKey,
		updatedItem,
		getItemId,
		shouldIncludeItem,
		getStatusFromKey = getDefaultStatusFromKey,
		getMaxDocs = ({list}: {list: TList}) => list.limit || 10,
		currentListKeyToRevalidate
	}: IMutateElasticListCachesOptions<TItem, TList>): Promise<void> => {
		const cachedKeys = getCachedListKeys({cache: cache as TSwrCacheLike, baseApiKey});

		await Promise.all(
			cachedKeys.map(async (key) => {
				const status = getStatusFromKey({key});
				const shouldInclude = shouldIncludeItem({status, item: updatedItem});

				await mutate(
					key,
					(current?: TList) => {
						if (!current) return current;

						const existingDocs = current.docs || [];
						const {nextDocs, totalDocsDelta} = getUpdatedDocs({
							existingDocs,
							updatedItem,
							getItemId,
							shouldInclude,
							maxDocs: getMaxDocs({list: current})
						});

						const nextTotalDocs =
							typeof current.totalDocs === 'number'
								? current.totalDocs + totalDocsDelta
								: current.totalDocs;

						return {
							...current,
							docs: nextDocs,
							totalDocs: nextTotalDocs
						};
					},
					{revalidate: false}
				);
			})
		);

		if (currentListKeyToRevalidate) {
			await mutate(currentListKeyToRevalidate);
		}
	};

	return {mutateElasticListCaches};
};

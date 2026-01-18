import {IElasticResponse} from '@bloovo/web-core/ui';
import {IAggregationBucket, IKbOption} from '@bloovo/web-core/ui';
import {Text} from '@mantine/core';

export const getElasticSearchDropDownPaginationCallback = ({data}: {data: unknown}): unknown[] => {
	return (data as IElasticResponse)?.hits?.hits?.map((hit) => hit) || [];
};

/**
 * Transforms aggregation buckets from API response to dropdown options
 * @param aggregation - The aggregation object containing buckets
 * @returns Array of dropdown options
 */
export const transformAggregationToOptions = (
	aggregation: {buckets?: IAggregationBucket[]} | undefined
): IKbOption[] => {
	if (!aggregation?.buckets) return [];

	return aggregation.buckets.map((bucket) => {
		const name = bucket.value?.buckets?.[0]?.key || bucket.key;
		const count = bucket.doc_count;

		return {
			id: bucket.key,
			value: bucket.key,
			label: (
				<Text>
					{name}
					<Text component="span" c="primary" mx="xs">
						({count})
					</Text>
				</Text>
			)
		};
	});
};

import {IKbOption} from '@bloovo/web-core/ui';
import {IAggregationBucket} from '@core-adapter/_lib/models/elastic-search.interface';
import {Text} from '@mantine/core';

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
					{name}{' '}
					<Text component="span" c="primary">
						({count})
					</Text>
				</Text>
			)
		};
	});
};

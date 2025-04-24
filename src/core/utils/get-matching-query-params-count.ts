import {IJbPrimaryFiltersSchema} from '@core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
/**
 * Calculates the number of query parameters in the URL that match the fields
 * defined in the filter schema.
 *
 * Useful for determining how many filters are currently active based on the URL.
 *
 * @param filterSchema - The schema defining the valid filter fields.
 * @param searchParamsUrl - A key-value map of the current query parameters.
 * @returns The number of query parameters that match the schema field names.
 *
 * @example
 * const filterSchema = [
 *   { name: 'price', type: 'range',... },
 *   { name: 'category', type: 'select',... }
 * ];
 *
 * const searchParamsUrl = {
 *   priceFrom: '10',
 *   category: 'books',
 *   sort: 'asc'
 * };
 *
 * getMatchingQueryParamsCount({ filterSchema, searchParamsUrl });
 * // Output: 2 (matches 'priceFrom' and 'category')
 */

const getFormSchemaNames = ({
	filterSchema
}: {
	filterSchema: IJbPrimaryFiltersSchema[];
}) => {
	return new Set(
		filterSchema.flatMap(({name, type}) =>
			type === 'range' ? [`${name}From`] : name
		)
	);
};
export const getMatchingQueryParamsCount = ({
	filterSchema,
	searchParamsUrl
}: {
	filterSchema: IJbPrimaryFiltersSchema[];
	searchParamsUrl: Record<string, string>;
}): number => {
	const schemaNames = getFormSchemaNames({filterSchema});

	return Object.keys(searchParamsUrl).filter((key) => schemaNames?.has(key))
		?.length;
};

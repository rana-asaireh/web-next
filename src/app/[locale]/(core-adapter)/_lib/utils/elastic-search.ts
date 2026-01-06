import {IElasticSearchResponse, IFormattedElasticResponse} from '@core-adapter/_lib/model/elastic-search.interface';

/**
 * Formats an Elasticsearch API response into the IElasticResponse-compatible structure
 * expected by KbPrimaryListLayout and other components.
 *
 * @template T - The document type contained in the Elasticsearch _source field
 * @param response - The Elasticsearch API response
 * @param page - Current page number (defaults to 1)
 * @param pageSize - Number of items per page (defaults to 10)
 * @returns Formatted response compatible with IElasticResponse interface
 *
 * @example
 * ```typescript
 * const formattedData = formatElasticResponse<IAgency>({
 *   response: apiResponse,
 *   page: 1,
 *   pageSize: 10
 * });
 * // Returns: { docs, page, totalPages, totalDocs, ... }
 * ```
 */
export const formatElasticResponse = <T>({
	response,
	page = 1,
	pageSize = 10
}: {
	response: IElasticSearchResponse<T> | undefined;
	page?: number;
	pageSize?: number;
}): IFormattedElasticResponse<T> | undefined => {
	if (!response) {
		return undefined;
	}

	const totalDocs = response?.hits?.total?.value || 0;
	const totalPages = Math.ceil(totalDocs / pageSize) || 1;

	// Extract and format documents from hits
	const docs =
		response?.hits?.hits?.map((hit) => ({
			...hit._source,
			_id: hit._id
		})) || [];

	// Calculate pagination metadata
	const hasNextPage = page < totalPages;
	const hasPrevPage = page > 1;
	const prevPage = hasPrevPage ? page - 1 : 0;
	const nextPage = hasNextPage ? page + 1 : 0;
	const pagingCounter = (page - 1) * pageSize + 1;

	return {
		docs,
		page,
		size: pageSize,
		total: totalDocs,
		pages: totalPages,
		totalDocs,
		totalPages,
		limit: pageSize,
		prevPage,
		nextPage,
		hasNextPage,
		hasPrevPage,
		pagingCounter,
		aggregations: response?.aggregations
	};
};

export const getElasticSearchDropDownPaginationCallback = ({data}: {data: unknown}): unknown[] => {
	const eResponse = data as IElasticSearchResponse<unknown>;

	return eResponse?.hits?.hits?.map((hit) => hit) || [];
};

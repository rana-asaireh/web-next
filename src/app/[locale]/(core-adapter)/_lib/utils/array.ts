/**
 * Returns a new array containing only the first occurrence of each item, determined by a unique key.
 *
 * @template T - The type of items in the array.
 * @param {array, extractKeyCallback} - array: the array to filter for unique items; extractKeyCallback: function to extract the unique key from each item.
 * @returns {T[]} A new array with duplicates removed based on the key.
 *
 * @example
 * // Remove duplicates by 'id'
 * getUniqueItems({ array: [{id: 1}, {id: 2}, {id: 1}], extractKeyCallback: item => item.id }); // [{id: 1}, {id: 2}]
 * getUniqueItems({ array: [{code: 'a'}, {code: 'b'}, {code: 'a'}], extractKeyCallback: item => item.code }); // [{code: 'a'}, {code: 'b'}]
 */
export const getUniqueItems = <T>({
	array,
	extractKeyCallback
}: {
	array: T[];
	extractKeyCallback: (item: T) => string | number;
}): T[] => {
	if (array.length === 0) return [];
	const seenKeys = new Set<string | number>();

	return array.filter((item) => {
		const key = extractKeyCallback(item);
		if (seenKeys.has(key)) return false;
		seenKeys.add(key);

		return true;
	});
};

/**
 * Converts an API response to a plain array of items.
 *
 * Handles paginated objects with a `docs` array, direct arrays, or returns an empty array for invalid input.
 *
 * @template T - The type of items in the array.
 * @param {unknown} data - The API response, which may be a paginated object or an array.
 * @returns {T[]} The extracted array of items.
 *
 * @example
 * // Paginated response
 * extractArrayFromApiResponse({ docs: [{ id: 1 }, { id: 2 }] }); // [{ id: 1 }, { id: 2 }]
 *
 * // Direct array
 * extractArrayFromApiResponse([{ id: 1 }, { id: 2 }]); // [{ id: 1 }, { id: 2 }]
 *
 * // Invalid input
 * extractArrayFromApiResponse(undefined); // []
 */
export const extractArrayFromApiResponse = <T>(data?: unknown): T[] => {
	if (!data) return [];

	// If it's a paginated object with a docs array
	if (
		typeof data === 'object' &&
		'docs' in data &&
		Array.isArray(data.docs)
	) {
		return (data as {docs: T[]}).docs;
	}

	// If it's already an array
	if (Array.isArray(data)) return data as T[];

	return [];
};

import {getStreamableFileUrl, kbFetch} from '@bloovo/web-core/utils';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';

/**
 * Extracts the text value from an Excel cell.
 * Handles both plain string cells and rich text cells (objects with a 'text' property).
 *
 * @param options - The options object.
 * @param options.cell - The cell value, which can be a string or an object with a 'text' property.
 * @returns The extracted text value, or undefined if the cell is empty.
 */
export const getExcelCellTextValue = ({
	cell
}: {
	cell: unknown;
}): string | undefined => {
	if (!cell) return;

	return typeof cell === 'object' &&
		cell &&
		'text' in (cell as Record<string, string | number | boolean>)
		? ((cell as Record<string, string | number | boolean>)?.text as string)
		: (cell as string);
};

/**
 * Extracts and splits comma-separated text values from an Excel cell.
 * Handles both plain string cells and rich text cells (objects with a 'text' property).
 *
 * @param options - The options object.
 * @param options.input - The cell value containing comma-separated values.
 * @returns An array of trimmed, non-empty string values, or undefined if input is empty.
 *
 * @example
 * splitExcelCellTextValues({ input: 'value1, value2, value3' })
 * // Returns: ['value1', 'value2', 'value3']
 */
export const splitExcelCellTextValues = ({
	input
}: {
	input: unknown;
}): string[] | undefined => {
	const rawInput =
		typeof input === 'object' &&
		input &&
		'text' in (input as Record<string, unknown>)
			? ((input as Record<string, unknown>)?.text as string)
			: (input as string | undefined);
	if (!rawInput) return;

	return rawInput
		.toString()
		.split(',')
		.map((item: string) => item.trim())
		.filter(Boolean);
};

/**
 * Converts a File object or a file ID string to an ArrayBuffer.
 * If the input is a string (file ID), it fetches the file from the server using the streamable file URL.
 *
 * @param options - The options object.
 * @param options.input - Either a File object or a string file ID.
 * @returns A Promise that resolves to the ArrayBuffer representation of the file.
 */
export const getArrayBufferFromInput = async ({
	input
}: {
	input: File | string;
}): Promise<ArrayBuffer> => {
	if (typeof input === 'string') {
		const url = getStreamableFileUrl({
			id: input,
			fileApiConfig: FILE_API_CONFIG
		});
		const blob = await kbFetch<Blob>('', {}, url);

		return blob.arrayBuffer();
	}

	return input.arrayBuffer();
};

/**
 * Cleans a payload object by removing empty or falsy values.
 * Filters out undefined, null, empty strings, and empty arrays.
 *
 * @param data - The raw payload object to clean.
 * @returns A new object containing only non-empty values.
 *
 * @example
 * getCleanRawPayload({ name: 'John', age: null, tags: [], status: '' })
 * // Returns: { name: 'John' }
 */
export const getCleanRawPayload = (data: unknown): unknown => {
	return Object.entries(data as Record<string, unknown>).reduce<
		Record<string, unknown>
	>((acc, [key, value]) => {
		if (
			value !== undefined &&
			value !== null &&
			!(Array.isArray(value) && value.length === 0) &&
			value !== ''
		) {
			acc[key as keyof unknown] = value;
		}

		return acc;
	}, {}) as Record<string, unknown>;
};

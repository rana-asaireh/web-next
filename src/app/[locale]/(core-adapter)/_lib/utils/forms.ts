import {INPUT_PREFIX} from '@bloovo/web-core/constants';
import {ILookUpInfo} from '../model/general';

/**
 * Creates a lookup info object from the given item.
 *
 * @param {Record<string, any>} params.item - The data item containing the ID and translation information.
 * @param {string} params.translationKey - The key to retrieve the translated label.
 * @param {string} params.locale - The locale to use for translation.
 * @returns {ILookUpInfo} The created lookup info object.
 */
export const createLookup = ({
	item,
	translationKey = 'name',
	locale
}: {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	item: Record<string, any>;
	translationKey?: string;
	locale: string;
}): ILookUpInfo => ({
	id: item._id,
	value: item._id,
	label:
		item?.translations?.[locale]?.[translationKey] ||
		item?.[translationKey] ||
		item?.name ||
		''
});

/**
 * Formats data (single object or array) into a structure suitable for a form field,
 * supporting both single and multi-select inputs.
 *
 * Returns:
 * - For array: { [name]: string[], [name+LOOKUP_INFO]: ILookUpInfo[] }
 * - For object: { [name]: string, [name+LOOKUP_INFO]: ILookUpInfo[] }
 *
 * The lookup info is always returned as an array for consistency.
 *
 * @param {string} [params.name='name'] - The base name for the form field.
 * @param {Record<string, any>[] | Record<string, any> | null | undefined} params.data - The data to format. Each item should have an `_id`.
 * @param {string} params.translationKey - The key to retrieve the translated label from each data item.
 * @param {string} params.locale - The current locale to use for translation.
 * @returns {Record<string, string | string[] | ILookUpInfo[]>} An object containing the formatted field data.
 */
export const formatFieldData = ({
	name,
	data,
	translationKey = 'name',
	locale
}: {
	name: string;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	data: Record<string, any>[] | Record<string, any> | null | undefined;
	translationKey?: string;
	locale: string;
}): Record<string, string | string[] | ILookUpInfo[]> => {
	const lookupKey = `${name}${INPUT_PREFIX.LOOKUP_INFO}`;

	if (Array.isArray(data)) {
		const ids = data.map((item) => item._id);
		const lookupInfo = data.map((item) =>
			createLookup({item, translationKey, locale})
		);

		return {
			[name]: ids,
			[lookupKey]: lookupInfo
		};
	}

	if (data && typeof data === 'object' && '_id' in data) {
		const id = data._id;
		const lookup = createLookup({item: data, translationKey, locale});

		return {
			[name]: id,
			[lookupKey]: [lookup]
		};
	}

	// Fallback for invalid or empty data
	return {
		[name]: Array.isArray(data) ? [] : '',
		[lookupKey]: []
	};
};

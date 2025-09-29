import {INPUT_PREFIX} from '@bloovo/web-core/constants';
import {ILookUpInfo} from '../model/general';

/**
 * Formats a list of data into a structure suitable for a form field,
 * typically for a lookup or multi-select input.
 *
 * It creates two main properties on the resulting object:
 * 1. A property named after the `name` parameter, containing an array of IDs.
 * 2. A property for lookup information, containing an array of objects with id, value, and a translated label.
 *
 * @param {string} [params.name='name'] - The base name for the form field.
 * @param {Array<Record<string, any>>} params.dataList - The list of data objects to format. Each object should have an `_id`.
 * @param {string} params.translationKey - The key to retrieve the translated label from each data object.
 * @param {string} params.locale - The current locale to use for translation.
 * @returns {object} An object containing the formatted field data.
 */
export const formatFieldData = ({
	name = 'name',
	dataList,
	translationKey,
	locale
}: {
	name: string;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	dataList: Record<string, any>[];
	translationKey: string;
	locale: string;
}): Record<string, string[] | ILookUpInfo[]> => {
	const ids: string[] = [];
	const lookupInfo: ILookUpInfo[] = [];
	dataList.forEach((data) => {
		ids.push(data._id);
		lookupInfo.push({
			id: data._id,
			value: data._id,
			label:
				data?.translations?.[locale]?.[translationKey] ||
				data?.[translationKey] ||
				''
		});
	});

	return {
		[name]: ids,
		[`${name}${INPUT_PREFIX.LOOKUP_INFO}`]: lookupInfo
	};
};

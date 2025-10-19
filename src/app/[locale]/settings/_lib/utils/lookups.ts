// Utility to transform lookup data for dropdowns
import {IOptionsCallbackParams} from '@bloovo/web-core/inputs';
import {IKbOption} from '@bloovo/web-core/ui';
import {LOOKUP_LINKS} from '@settings/_lib/constants/api';
import {ILookUpItem, LookupKey, LookupType} from '../models/lookup-interface';
import {
	extractArrayFromApiResponse,
	getUniqueItems
} from '@core-adapter/_lib/utils/array';

/**
 * Transforms lookup data into dropdown options.
 * @param {Object} params - The parameters object.
 * @param {any} params.data - The raw data from the API response.
 * @param {string} [params.lookupType='job_post'] - The type of lookup ('job_seeker' or 'job_post').
 * @param {string} [params.locale='EN'] - The locale for translations.
 * @param {IKbOption[]} [params.initialOptions=[]] - Initial static options to include.
 * @returns {IKbOption[]} An array of dropdown options.
 *
 * @example
 * // Example usage in an input schema:
 * {
 *   inputType: INPUT_TYPE.DROPDOWN,
 *   SWRConfig,
 *   name: 'country',
 *   label: t('country'),
 *   options: ({data}: IOptionsCallbackParams): IKbOption[] => {
 *     return getLookupOptions({
 *       data,
 *       lookupType: 'job_post',
 *       locale: 'EN'
 *     });
 *   },
 *   placeholder: t('select'),
 *   validations: [{rule: 'required'}],
 *   searchable: false,
 *   clearable: true,
 *   isDebounced: true,
 *   dropdownConfig: {
 *     api: getLookupLink({
 *       lookupType: 'job_post',
 *       lookupName: 'COUNTRIES'
 *     })
 *   }
 * }
 */
export const getLookupOptions = ({
	data,
	lookupType = 'job_post',
	locale = 'EN',
	initialOptions = []
}: IOptionsCallbackParams & {
	lookupType?: string;
	locale?: string;
	initialOptions?: IKbOption[];
} = {}): IKbOption[] => {
	const dataArray = extractArrayFromApiResponse<ILookUpItem>(data);
	let options = [...initialOptions];
	if (Array.isArray(dataArray)) {
		const dataOptions = dataArray.map((item: ILookUpItem) => ({
			label:
				item?.translations?.[locale]?.[lookupType as LookupType] ||
				item?.[lookupType as LookupType],
			value: item._id,
			id: item._id
		})) as IKbOption[];

		options = getUniqueItems({
			array: [...options, ...dataOptions],
			extractKeyCallback: (item) => item.value
		});
	}

	return options;
};

/**
 * Returns a lookup API URL with a type query parameter.
 *
 * @param {Object} params - The parameters object.
 * @param {LookupKey} params.lookupName - The lookup key (e.g., 'COUNTRIES', 'CITIES').
 * @param {LookupType} params.lookupType - The lookup type value to append as query.
 * @returns {string} The constructed lookup URL with ?type=lookupType.
 *
 * @example
 *   getLookupLink({ lookupName: 'COUNTRIES', lookupType: 'job_seeker' })
 *   // '/settings/lookups/countries?type=job_seeker'
 */
export const getLookupLink = ({
	lookupName,
	lookupType
}: {
	lookupName: LookupKey;
	lookupType: LookupType;
}): string => {
	return `/settings/lookups/${LOOKUP_LINKS[lookupName]}?type=${lookupType}`;
};

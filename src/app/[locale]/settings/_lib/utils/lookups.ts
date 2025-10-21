import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {IKbOption, TranslationDetails} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {LookupsType} from '../models/lookups.type';
import {IBaseLookup} from '../models/lookups.interface';

/**
 * Transforms lookup data into dropdown options.
 * @param {Object} params - The parameters object.
 * @param {unknown} params.data - The raw data from the API response.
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
 *     api: LOOKUP_LINKS.COUNTRIES({lookupType: 'job_post'})
 *   }
 * }
 */
export const getLookupOptions = ({
	data,
	lookupType = 'job_post',
	locale = 'EN',
	initialOptions = []
}: IKbOptionsCallBackParams & {
	lookupType: LookupsType;
	locale: string;
	initialOptions?: IKbOption[];
}): IKbOption[] => {
	const lookupData = data ? (data as IBaseLookup[]) : [];
	const lookupTypeKey = lookupType as keyof TranslationDetails;
	const lookupOptions = lookupData.map((lookup) => ({
		id: lookup._id || '',
		value: lookup._id || '',
		label: getFieldTranslation({
			field: lookup,
			locale,
			translationKey: lookupTypeKey
		})
	}));

	return [...lookupOptions, ...initialOptions];
};

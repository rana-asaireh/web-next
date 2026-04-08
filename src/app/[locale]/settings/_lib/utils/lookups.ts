import {IKbDropdown, IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {IKbOption, InputSchema, TranslationDetails} from '@bloovo/web-core/ui';
import {getFieldTranslation, getStreamableFileUrl, isNullable} from '@bloovo/web-core/utils';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {revalidateByBaseApiKeys, SWRConfig} from '@core-adapter/_lib/utils/swr';
import {
	IBaseLookup,
	ILookupItemProps,
	ILookup,
	IFormattedLookupsFormPayload,
	ISharedLookupItemProps,
	ILookupItemSharedProps
} from '@settings/_lib/models/lookups.interface';
import {LOOKUPS_VALUES_CONFIG, SHOW_ON_MAP_KEY} from '@settings/_lib/constants/lookups.constant';
import {LookupsType, LookupsValues} from '@settings/_lib/models/lookups.type';
import {BASE_LOOKUPS_API_LINK, SETTINGS_LOOKUPS_API_LINKS} from '../constants/api';
import {COMMON_LOOKUPS_FIELDS} from '@settings/_lib/constants/lookups.routes.contstants';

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
 *   options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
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
	const lookupOptions = lookupData?.map((lookup) => ({
		id: lookup._id,
		value: lookup._id,
		label:
			getFieldTranslation({
				field: lookup,
				locale,
				translationKey: lookupTypeKey
			}) || lookup.name
	}));

	return [...lookupOptions, ...initialOptions];
};

export const getLookupsItemConfig = ({
	lookupType,
	lookupValue
}: {
	lookupType: LookupsType;
	lookupValue: LookupsValues;
}): ILookupItemProps => {
	const typeGroup = LOOKUPS_VALUES_CONFIG[lookupType as keyof typeof LOOKUPS_VALUES_CONFIG];

	return (typeGroup as Partial<Record<LookupsValues, ILookupItemProps>>)?.[lookupValue] as ILookupItemProps;
};

const isCustomLookupTranslation = ({lookupValue}: {lookupValue?: string}): boolean => {
	return (
		!!lookupValue &&
		[COMMON_LOOKUPS_FIELDS.REJECTION_REASONS, COMMON_LOOKUPS_FIELDS.CANCELLATION_REASONS].includes(lookupValue)
	);
};

/**
 * Generate form data into API payload
 */
export const generateLookupPayload = ({
	fieldData,
	schema,
	lookupValue,
	isJobPostLookup = false
}: {
	fieldData: ILookup;
	schema?: InputSchema[];
	lookupValue?: LookupsValues;
	isJobPostLookup?: boolean;
}): IFormattedLookupsFormPayload => {
	const {translations = {}, nationality_translations, name, country_id} = fieldData;
	const enTranslations = translations?.EN || {};
	const arTranslations = translations?.AR || {};
	const enNationalityTranslations = nationality_translations?.EN || {};
	const arNationalityTranslations = nationality_translations?.AR || {};
	const enNameTranslations = translations?.EN || {};
	const {job_post, job_seeker, employer} = enTranslations;
	const {job_post: ar_JobPost, job_seeker: ar_JobSeeker, employer: ar_Employer} = arTranslations;
	const {job_post: enNationalityJobPost, job_seeker: enNationalityJobSeeker} = enNationalityTranslations;
	const {job_post: arNationalityJobPost, job_seeker: arNationalityJobSeeker} = arNationalityTranslations;

	// Base translations handling
	const enJobPost = job_post || job_seeker || name;
	const enJobSeeker = job_seeker || job_post || name;
	const arJobPost = ar_JobPost || ar_JobSeeker || name;
	const arJobSeeker = ar_JobSeeker || ar_JobPost || name;
	const arEmployer = ar_Employer || ar_JobPost || ar_JobSeeker || name;
	const enEmployer = employer || job_post || job_seeker || name;

	// Base payload
	const payload: IFormattedLookupsFormPayload = {
		name: enNameTranslations.name || enJobPost,
		translations: isCustomLookupTranslation({lookupValue})
			? translations
			: {
					AR: {job_post: arJobPost, job_seeker: arJobSeeker, employer: arEmployer},
					EN: {job_post: enJobPost, job_seeker: enJobSeeker, employer: enEmployer}
				},
		...(nationality_translations && {
			nationality_translations: {
				AR: {
					job_post: arNationalityJobPost || arNationalityJobSeeker,
					job_seeker: arNationalityJobSeeker || arNationalityJobPost
				},
				EN: {
					job_post: enNationalityJobPost || enNationalityJobSeeker,
					job_seeker: enNationalityJobSeeker || enNationalityJobPost
				}
			}
		}),
		job_post: enJobPost,
		job_seeker: enJobSeeker,
		job_post_enabled: isJobPostLookup,
		job_seeker_enabled: !isJobPostLookup,
		employer: enEmployer || enJobPost,
		order: 0,
		...(country_id && {country_id})
	};

	// Attach all additional schema-defined fields dynamically
	schema?.forEach(({name}) => {
		const value = fieldData[name as keyof ILookup];
		const isArray = Array.isArray(value);
		const hasItems = isArray && value.length > 0;

		if (name === SHOW_ON_MAP_KEY) {
			payload[name] = hasItems;

			return;
		}

		if (!isNullable({value}) && (!isArray || hasItems)) {
			payload[name] = value;
		}
	});

	return payload;
};

export const revalidateLookupsList = async (): Promise<void> => {
	await revalidateByBaseApiKeys({
		keysToRevalidate: [BASE_LOOKUPS_API_LINK]
	});
};

/**
 * Returns shared lookup item props used in list/card rendering.
 */
export const getSharedLookupItemProps = ({
	item,
	lookupType,
	locale,
	icon,
	requiredPermissions,
	withTooltip = true,
	lookupValue,
	t
}: ILookupItemSharedProps): ISharedLookupItemProps => {
	const itemImage = item?.icon
		? getStreamableFileUrl({
				fileApiConfig: FILE_API_CONFIG,
				id: item.icon.trim(),
				isServerSide: true
			})
		: undefined;

	const isJobSeekerSector = lookupValue === COMMON_LOOKUPS_FIELDS.SECTORS && lookupType === 'job_seeker';
	const lookupItemTypeStatus = item?.[`${lookupType}_enabled` as keyof ILookup] as boolean;
	// For employer lookups, the `deleted` flag determines whether the action is delete or restore:
	// - active (not deleted) => can delete
	// - deleted => can restore
	const canDeleteLookupItem = lookupType === 'employer' ? !item.deleted : (lookupItemTypeStatus ?? !item.deleted);
	const ageGroupLookupItemSpecialCaseEdit = lookupValue === 'age-groups' && item?.job_post === t?.('any');
	const isRejectionReasonsLookup = lookupValue === 'rejection-reasons';
	const canEditLookupItem = ageGroupLookupItemSpecialCaseEdit === false;

	return {
		item: {
			...item,
			canDeleted: canDeleteLookupItem,
			canRestore: !canDeleteLookupItem,
			canEdit: canEditLookupItem
		},
		icon,
		iconImageSrc: isJobSeekerSector ? undefined : itemImage,
		title:
			getFieldTranslation({
				field: item,
				translationKey: isRejectionReasonsLookup ? 'name' : (lookupType as keyof TranslationDetails),
				locale
			}) || item?.name,
		requiredPermissions: {
			edit: requiredPermissions?.edit as string[],
			deleteRestore: requiredPermissions?.deleteRestore as string[],
			add: requiredPermissions?.add as string[]
		},
		withTooltip,
		allowedUserTypes: []
	};
};

/**
 * Builds the API lookupUrl with type, value and query string
 */
export const buildLookupUrl = ({
	lookupType,
	lookupValue,
	queryString = '',
	listOrder = 'created_at:asc',
	pageLimit = '10'
}: {
	lookupType?: LookupsType;
	lookupValue?: LookupsValues;
	queryString?: string;
	listOrder?: string;
	pageLimit?: string;
}): string => {
	// Base API path
	const baseLink = SETTINGS_LOOKUPS_API_LINKS.GET_LOOKUPS({
		lookupType: lookupType as LookupsType,
		lookupValue: lookupValue as LookupsValues
	});

	// Separate base and existing params (if any)
	const [basePath, existingParams = ''] = baseLink.split('?');

	// Initialize params with existing ones (like type=job_post)
	const params = new URLSearchParams(existingParams);

	// Add default parameters
	params.set('sort', listOrder);
	params.set('limit', pageLimit);
	params.set('page', '1');

	// Merge queryString overrides (page=2, filters, etc.)
	if (queryString) {
		const query = new URLSearchParams(queryString.startsWith('?') ? queryString.slice(1) : queryString);
		query.forEach((value, key) => params.set(key, value));
	}

	return decodeURIComponent(`${basePath}?${params.toString()}`);
};

/**
 * Returns `options` + `dropdownConfig` + `SWRConfig` for a lookup-based dropdown.
 * Spread the result directly into your InputSchema to avoid duplicating
 * getLookupOptions / buildLookupUrl boilerplate.
 *
 * @example
 * {
 *   inputType: INPUT_TYPE.DROPDOWN,
 *   name: 'sector',
 *   ...getLookupDropdownConfig({lookupValue: 'sectors', locale}),
 * }
 */
export const getLookupDropdownConfig = ({
	lookupValue,
	locale,
	lookupType = 'job_post',
	listOrder = 'job_post:asc',
	queryString = '',
	affectingFieldKey,
	affectingFieldQueryParamKey
}: {
	lookupValue: LookupsValues;
	locale: string;
	lookupType?: LookupsType;
	listOrder?: string;
	queryString?: string;
	affectingFieldKey?: string;
	affectingFieldQueryParamKey?: string;
}): Pick<IKbDropdown, 'options' | 'dropdownConfig' | 'SWRConfig'> => {
	return {
		SWRConfig,
		options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
			return getLookupOptions({data, lookupType, locale});
		},
		dropdownConfig: {
			api: buildLookupUrl({lookupType, lookupValue, queryString, listOrder}),
			...(affectingFieldKey && {affectingFieldKey}),
			...(affectingFieldQueryParamKey && {affectingFieldQueryParamKey})
		}
	};
};

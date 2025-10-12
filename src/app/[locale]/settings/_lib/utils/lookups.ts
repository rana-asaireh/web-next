import {
	ILookupItemProps,
	ILookup,
	IFormattedLookupsFormPayload,
	ISharedLookupItemProps,
	ILookupItemSharedProps
} from '@settings/_lib/models/lookups.interface';
import {
	CITIES_LOOKUP_KEY,
	COUNTRIES_LOOKUP_KEY,
	LOOKUPS_QUERY_REPLACEMENT_KEYS,
	LOOKUPS_VALUES_CONFIG,
	SHOW_ON_MAP_KEY,
	UNIVERSITIES_LOOKUP_KEY
} from '@settings/_lib/constants/lookups.constant';
import {InputSchema, TranslationDetails} from '@bloovo/web-core/ui';
import {
	getFieldTranslation,
	getStreamableFileUrl,
	isNullable
} from '@bloovo/web-core/utils';
import {mutate} from 'swr';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {LookupsType, LookupsValues} from '../models/lookups.type';
import {
	BASE_LOOKUPS_API_LINK,
	SETTINGS_LOOKUPS_API_LINKS
} from '../constants/api';

export const getLookupsItemConfig = ({
	lookupType,
	lookupValue
}: {
	lookupType: LookupsType;
	lookupValue: LookupsValues;
}): ILookupItemProps => {
	const typeGroup =
		LOOKUPS_VALUES_CONFIG[lookupType as keyof typeof LOOKUPS_VALUES_CONFIG];

	return typeGroup[lookupValue];
};

/**
 * Generate form data into API payload
 */
export const generateLookupPayload = ({
	fieldData,
	schema
}: {
	fieldData: ILookup;
	schema?: InputSchema[];
}): IFormattedLookupsFormPayload => {
	const {translations = {}, name, country_id} = fieldData;
	const enTranslations = translations?.EN || {};
	const arTranslations = translations?.AR || {};
	const {job_post, job_seeker} = enTranslations;
	const {job_post: ar_JobPost, job_seeker: ar_JobSeeker} = arTranslations;
	// Base translations handling
	const enJobPost = job_post || job_seeker || name;
	const enJobSeeker = job_seeker || job_post || name;
	const arJobPost = ar_JobPost || ar_JobSeeker || name;
	const arJobSeeker = ar_JobSeeker || ar_JobPost || name;

	const payload: IFormattedLookupsFormPayload = {
		name: enJobPost,
		translations: {
			AR: {job_post: arJobPost, job_seeker: arJobSeeker},
			EN: {job_post: enJobPost, job_seeker: enJobSeeker}
		},
		job_post: enJobPost,
		job_seeker: enJobSeeker,
		employer: enJobPost,
		...(country_id && {country_id})
	};

	// Add all schema-defined fields dynamically
	// attach all additional schema-defined fields dynamically
	// ex: show_on_map, experienceFrom, address, etc.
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

export const revalidateLookupsList = async ({
	lookupType,
	lookupValue,
	listOrder = 'created_at:desc',
	selectedItemId,
	queryString = ''
}: {
	lookupType: LookupsType;
	lookupValue: LookupsValues;
	listOrder?: string;
	selectedItemId?: string;
	queryString?: string;
}): Promise<void> => {
	const normalizedQuery = normalizeQueryKeys({queryString});
	const querySuffix = normalizedQuery ? `&${normalizedQuery}` : '';

	if (
		lookupValue === COUNTRIES_LOOKUP_KEY ||
		lookupValue === CITIES_LOOKUP_KEY ||
		lookupValue === UNIVERSITIES_LOOKUP_KEY
	) {
		const countriesUrl = `${BASE_LOOKUPS_API_LINK}/countries?type=${lookupType}&sort=${listOrder}${querySuffix}`;
		const citiesUrl = `${BASE_LOOKUPS_API_LINK}/cities?type=${lookupType}&country=${selectedItemId}${querySuffix}`;
		const universitiesUrl = `${BASE_LOOKUPS_API_LINK}/universities?type=${lookupType}&country=${selectedItemId}${querySuffix}`;

		await mutate(countriesUrl);

		if (selectedItemId) {
			await mutate(citiesUrl);
			await mutate(universitiesUrl);
		}
	} else {
		const lookupUrl = `${SETTINGS_LOOKUPS_API_LINKS.GET_LOOKUPS({
			lookupType,
			lookupValue
		})}&sort=${listOrder}&limit=50${querySuffix}`;

		await mutate(lookupUrl);
	}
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
	withTooltip = true
}: ILookupItemSharedProps): ISharedLookupItemProps => {
	const itemImage = item?.icon
		? getStreamableFileUrl({
			fileApiConfig: FILE_API_CONFIG,
			id: item.icon.trim()
		})
		: undefined;

	const lookupItemTypeStatus = item?.[
		`${lookupType}_enabled` as keyof ILookup
	] as boolean;

	const canDeleteLookupItem =
		lookupType === 'employer'
			? !!item.deleted
			: (lookupItemTypeStatus ?? !item.deleted);

	return {
		item: {
			...item,
			canDeleted: canDeleteLookupItem,
			canRestore: !canDeleteLookupItem
		},
		icon,
		iconImageSrc: itemImage,
		title:
			getFieldTranslation({
				field: item,
				translationKey: lookupType as keyof TranslationDetails,
				locale
			}) || item?.name,
		requiredPermissions: {
			edit: requiredPermissions?.edit as string[],
			deleteRestore: requiredPermissions?.deleteRestore as string[],
			add: requiredPermissions?.add as string[]
		},
		withTooltip,
		//TODO: to be removed in permissions ticket
		allowedUserTypes: [USER_TYPE.ADMIN]
	};
};

/**
 * Builds the API lookupUrl with type, value and query string
 */
export const buildLookupUrl = ({
	lookupType,
	lookupValue,
	queryString,
	listOrder = 'created_at:desc'
}: {
	lookupType?: LookupsType;
	lookupValue?: LookupsValues;
	queryString: string;
	listOrder?: string;
}): string => {
	const baseUrl = `${SETTINGS_LOOKUPS_API_LINKS.GET_LOOKUPS({lookupType: lookupType as LookupsType, lookupValue: lookupValue as LookupsValues})}&sort=${
		listOrder
	}&limit=50`;

	return queryString
		? `${baseUrl}${baseUrl.includes('?') ? '&' : '?'}${queryString.slice(1)}`
		: baseUrl;
};

/**
 * Normalizes custom query keys (like universities_page, cities_status)
 * to their real equivalents (page, search, record_status).
 */
export const normalizeQueryKeys = ({
	queryString
}: {
	queryString: string;
}): string => {
	// Remove starting '?' if it exists
	// Input: "?universities_page=2&universities_status=all"
	// Output: "universities_page=2&universities_status=all"
	const cleanQuery = queryString.replace(/^\?/, '');

	// Convert query string into an object
	const query = Object.fromEntries(new URLSearchParams(cleanQuery));

	// Replace keys safely
	const replacedQuery = Object.fromEntries(
		Object.entries(query).map(([key, value]) => [
			LOOKUPS_QUERY_REPLACEMENT_KEYS[key] || key,
			value
		])
	);

	// Convert back to string
	return new URLSearchParams(replacedQuery).toString();
};

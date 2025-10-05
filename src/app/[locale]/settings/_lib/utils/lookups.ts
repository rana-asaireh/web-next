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
	const {translations = {}, name} = fieldData;
	const enTranslations = translations?.EN || {};
	const arTranslations = translations?.AR || {};
	const {job_post, job_seeker} = enTranslations;
	const {job_post: ar_JobPost, job_seeker: ar_JobSeeker} = arTranslations;
	// Base translations handling
	const enJobPost = job_post || job_seeker || name;
	const enJobSeeker = job_seeker || job_post || name;
	const arJobPost = ar_JobPost || ar_JobSeeker || name;
	const arJobSeeker = ar_JobSeeker || ar_JobPost || name;
	const countryId = fieldData.country_id;

	const payload: IFormattedLookupsFormPayload = {
		name: enJobPost,
		translations: {
			AR: {job_post: arJobPost, job_seeker: arJobSeeker},
			EN: {job_post: enJobPost, job_seeker: enJobSeeker}
		},
		job_post: enJobPost,
		job_seeker: enJobSeeker,
		employer: enJobPost,
		...(countryId && {country_id: countryId})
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
	selectedItemId
}: {
	lookupType: LookupsType;
	lookupValue: LookupsValues;
	listOrder?: string;
	selectedItemId?: string;
}): Promise<void> => {
	if (
		lookupValue === COUNTRIES_LOOKUP_KEY ||
		lookupValue === CITIES_LOOKUP_KEY ||
		lookupValue === UNIVERSITIES_LOOKUP_KEY
	) {
		const countriesUrl = `${BASE_LOOKUPS_API_LINK}/countries?type=${lookupType}&sort=${listOrder}`;
		const citiesUrl = `${BASE_LOOKUPS_API_LINK}/cities?type=${lookupType}&country=${selectedItemId}`;
		const universitiesUrl = `${BASE_LOOKUPS_API_LINK}/universities?type=${lookupType}&country=${selectedItemId}`;

		await mutate(countriesUrl);

		if (selectedItemId) {
			await mutate(citiesUrl);
			await mutate(universitiesUrl);
		}
	} else {
		const lookupUrl = `${SETTINGS_LOOKUPS_API_LINKS.GET_LOOKUPS({
			lookupType,
			lookupValue
		})}&sort=${listOrder}&limit=50`;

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

	const canDeleteLookupItem =
		lookupType === 'employer'
			? !!item.deleted
			: (item?.deleted ??
				!item?.[`${lookupType}_enabled` as keyof ILookup]);

	return {
		item: {
			...item,
			canDeleted: !canDeleteLookupItem,
			canRestore: canDeleteLookupItem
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

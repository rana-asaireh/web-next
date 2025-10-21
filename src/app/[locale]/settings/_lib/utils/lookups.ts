import {
	ILookupItemProps,
	ILookup,
	IFormattedLookupsFormPayload,
	ISharedLookupItemProps,
	ILookupItemSharedProps
} from '@settings/_lib/models/lookups.interface';
import {
	LOOKUPS_VALUES_CONFIG,
	SHOW_ON_MAP_KEY
} from '@settings/_lib/constants/lookups.constant';
import {InputSchema, TranslationDetails} from '@bloovo/web-core/ui';
import {
	getFieldTranslation,
	getStreamableFileUrl,
	isNullable
} from '@bloovo/web-core/utils';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {LookupsType, LookupsValues} from '../models/lookups.type';
import {
	BASE_LOOKUPS_API_LINK,
	SETTINGS_LOOKUPS_API_LINKS
} from '../constants/api';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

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
	schema,
	lookupValue
}: {
	fieldData: ILookup;
	schema?: InputSchema[];
	lookupValue?: LookupsValues;
}): IFormattedLookupsFormPayload => {
	const {translations = {}, name, country_id} = fieldData;
	const enTranslations = translations?.EN || {};
	const arTranslations = translations?.AR || {};
	const enNameTranslations = translations?.EN || {};
	const {job_post, job_seeker} = enTranslations;
	const {job_post: ar_JobPost, job_seeker: ar_JobSeeker} = arTranslations;

	// Base translations handling
	const enJobPost = job_post || job_seeker || name;
	const enJobSeeker = job_seeker || job_post || name;
	const arJobPost = ar_JobPost || ar_JobSeeker || name;
	const arJobSeeker = ar_JobSeeker || ar_JobPost || name;

	// Base payload
	const payload: IFormattedLookupsFormPayload = {
		name: enNameTranslations.name || enJobPost,
		translations:
			lookupValue === 'rejection-reasons'
				? translations
				: {
					AR: {job_post: arJobPost, job_seeker: arJobSeeker},
					EN: {job_post: enJobPost, job_seeker: enJobSeeker}
				},
		job_post: enJobPost,
		job_seeker: enJobSeeker,
		employer: enJobPost,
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

	const ageGroupLookupItemSpecialCaseEdit =
		lookupValue === 'age-groups' && item?.job_post === t?.('any');

	return {
		item: {
			...item,
			canDeleted: canDeleteLookupItem,
			canRestore: !canDeleteLookupItem,
			canEdit: ageGroupLookupItemSpecialCaseEdit
				? !ageGroupLookupItemSpecialCaseEdit
				: true
		},
		icon,
		iconImageSrc: itemImage,
		title:
			getFieldTranslation({
				field: item,
				translationKey:
					lookupValue !== 'rejection-reasons'
						? (lookupType as keyof TranslationDetails)
						: 'name',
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
	params.set('limit', '50');
	params.set('page', '1');

	// Merge queryString overrides (page=2, filters, etc.)
	if (queryString) {
		const query = new URLSearchParams(
			queryString.startsWith('?') ? queryString.slice(1) : queryString
		);
		query.forEach((value, key) => params.set(key, value));
	}

	return decodeURIComponent(`${basePath}?${params.toString()}`);
};

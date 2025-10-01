import {
	ILookupItemProps,
	ILookup,
	IFormattedLookupsFormPayload,
	ISharedLookupItemProps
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
import {mutate} from 'swr';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {ReactNode} from 'react';
import {LookupsType, LookupsValues} from '../models/lookups.type';
import {SETTINGS_LOOKUPS_API_LINKS} from '../constants/api';

export const getLookupsItemConfig = ({
	lookupType,
	lookupValue
}: {
	lookupType: LookupsType;
	lookupValue: LookupsValues;
}): ILookupItemProps => {
	const typeGroup =
		LOOKUPS_VALUES_CONFIG[lookupType as keyof typeof LOOKUPS_VALUES_CONFIG];

	return typeGroup[lookupValue as keyof typeof typeGroup];
};

/**
 * Formats form data into API payload
 */
export const formatLookupPayload = ({
	fieldData,
	schema
}: {
	fieldData: ILookup;
	schema?: InputSchema[];
}): IFormattedLookupsFormPayload => {
	const enTranslations = fieldData?.translations?.EN || {};
	const arTranslations = fieldData?.translations?.AR || {};
	const {job_post, job_seeker} = enTranslations;
	const {job_post: ar_JobPost, job_seeker: ar_JobSeeker} = arTranslations;
	// Base translations handling
	const enJobPost = job_post || job_seeker || fieldData.name;
	const enJobSeeker = job_seeker || job_post || fieldData.name;
	const arJobPost = ar_JobPost || ar_JobSeeker || fieldData.name;
	const arJobSeeker = ar_JobSeeker || ar_JobPost || fieldData.name;

	const payload: {
		name: string;
		translations: {
			AR: {job_post: string; job_seeker: string};
			EN: {job_post: string; job_seeker: string};
		};
		job_post: string;
		job_seeker: string;
		employer: string;
		[key: string]: unknown;
	} = {
		name: enJobPost,
		translations: {
			AR: {job_post: arJobPost, job_seeker: arJobSeeker},
			EN: {job_post: enJobPost, job_seeker: enJobSeeker}
		},
		job_post: enJobPost,
		job_seeker: enJobSeeker,
		employer: enJobPost
	};

	// Add all schema-defined fields dynamically
	schema?.forEach((field) => {
		const key = field.name;
		const value = fieldData[key as keyof ILookup];
		const isShowOnMap = key === SHOW_ON_MAP_KEY;

		if (isShowOnMap) {
			payload[key] =
				Array.isArray(value) && !!value?.length ? true : false;
		} else if (
			!isNullable({value}) &&
			!(Array.isArray(value) && !value.length) &&
			!isShowOnMap
		) {
			payload[key] = value;
		}
	});

	return payload;
};

export const revalidateLookupsList = async ({
	lookupType,
	lookupValue,
	listOrder = 'created_at:desc'
}: {
	lookupType: LookupsType;
	lookupValue: LookupsValues;
	listOrder?: string;
}): Promise<void> => {
	const revalidateUrl = `${SETTINGS_LOOKUPS_API_LINKS.GET_LOOKUPS({lookupType, lookupValue})}&sort=${listOrder}&limit=50`;
	await mutate(revalidateUrl);
};

/**
 * Returns shared lookup item props used in list/card rendering.
 */
export const getSharedLookupItemProps = ({
	item,
	lookupType,
	locale,
	icon,
	requiredPermissions
}: {
	item: ILookup;
	lookupType: LookupsType;
	locale: string;
	icon?: ReactNode;
	requiredPermissions?: {
		edit?: string[];
		deleteRestore?: string[];
		add?: string[];
	};
}): ISharedLookupItemProps => {
	const itemImage = item?.icon
		? getStreamableFileUrl({
			fileApiConfig: FILE_API_CONFIG,
			id: item.icon
		})
		: undefined;

	const isDeletedLookupItem =
		lookupType === 'employer'
			? !!item.deleted
			: (item?.deleted ??
				!item?.[`${lookupType}_enabled` as keyof ILookup]);

	return {
		item: {
			...item,
			canDeleted: !isDeletedLookupItem,
			canRestore: isDeletedLookupItem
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
		allowedUserTypes: [USER_TYPE.ADMIN]
	};
};

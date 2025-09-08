import {
	IDropdownItemProps,
	IElasticHit,
	IFormattedLookupsFormPayload
} from '@settings/_lib/models/lookups.interface';
import {
	LOOKUPS_VALUES_CONFIG,
	SHOW_ON_MAP_KEY
} from '@settings/_lib/constants/lookups.constant';
import {InputSchema} from '@bloovo/web-core/ui';
import {isNullable} from '@bloovo/web-core/utils';
import {mutate} from 'swr';

export const getDropdownItemConfig = ({
	lookupType,
	lookupValue
}: {
	lookupType: string;
	lookupValue: string;
}): IDropdownItemProps => {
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
	fieldData: IElasticHit;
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
		const value = fieldData[key as keyof IElasticHit];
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
	url
}: {
	url?: string;
}): Promise<void> => {
	await mutate(url);
};

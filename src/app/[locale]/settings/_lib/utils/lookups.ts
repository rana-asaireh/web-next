import {
	IDropdownItemProps,
	IElasticHit,
	IElasticHits,
	IFormattedElastic,
	IFormattedLookupsFormPayload
} from '@settings/_lib/models/lookups.interface';
import {
	LOOKUPS_VALUES_CONFIG,
	SHOW_ON_MAP_KEY
} from '@settings/_lib/constants/lookups.constant';
import {InputSchema} from '@bloovo/web-core/ui';
import {isNullable} from '@bloovo/web-core/utils';

export const formatElasticHits = ({
	hits
}: {
	hits?: IElasticHits;
}): IFormattedElastic => {
	const PAGE = 1;
	const PAGE_LIMIT = 10;
	const totalValue = hits?.total?.value;
	const dataList = Array.isArray(hits?.hits)
		? hits.hits.map((item) => ({
			_id: item._id,
			type: item.type,
			name: item.name,
			deleted: item.deleted,
			translations: item.translations,
			_source: item._source
		}))
		: [];

	return {
		docs: dataList?.length ? dataList : [],
		page: PAGE,
		limit: PAGE_LIMIT,
		pages: Math.ceil((totalValue || 10) / PAGE_LIMIT),
		totalDocs: totalValue as number
	};
};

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

	// Base translations handling
	const enJobPost =
		enTranslations.job_post || enTranslations.job_seeker || fieldData.name;
	const enJobSeeker =
		enTranslations.job_seeker || enTranslations.job_post || fieldData.name;
	const arJobPost =
		arTranslations.job_post || arTranslations.job_seeker || fieldData.name;
	const arJobSeeker =
		arTranslations.job_seeker || arTranslations.job_post || fieldData.name;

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

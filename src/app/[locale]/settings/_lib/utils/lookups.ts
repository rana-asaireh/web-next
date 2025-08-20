import {
	IDropdownItemProps,
	IElasticHit,
	IElasticHits
} from '@settings/_lib/models/lookups.interface';
import {DROPDOWN_VALUES_CONFIG} from '@settings/_lib/constants/lookups.constant';

export const formatElasticHits = ({
	hits
}: {
	hits?: IElasticHits;
}): {
	docs: IElasticHit[];
	page: number;
	limit: number;
	pages: number;
	totalDocs: number;
} => {
	const PAGE = 1;
	const PAGE_LIMIT = 10;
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

	// mimic paginated response from elastic response
	return {
		docs: dataList?.length ? dataList : [],
		page: PAGE,
		limit: PAGE_LIMIT,
		pages: (hits?.total?.value || 10) / PAGE_LIMIT,
		totalDocs: hits?.total?.value as number
	};
};

export const getDropdownItemConfig = ({
	dropdownType,
	dropdownValue
}: {
	dropdownType: string;
	dropdownValue: string;
}): IDropdownItemProps | undefined => {
	if (!dropdownType || !dropdownValue) return undefined;

	const typeGroup =
		DROPDOWN_VALUES_CONFIG[
			dropdownType as keyof typeof DROPDOWN_VALUES_CONFIG
		];
	if (!typeGroup) return undefined;

	return typeGroup[dropdownValue as keyof typeof typeGroup];
};

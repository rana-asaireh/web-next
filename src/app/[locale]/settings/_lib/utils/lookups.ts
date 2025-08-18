import {DROPDOWN_VALUES} from '@settings/_lib/constants/constants';
import {
	IDropdownItemProps,
	IHit,
	IHits
} from '@settings/_lib/models/lookups.interface';

export const formatElasticHits = ({
	hits
}: {
	hits?: IHits;
}): {
	docs: IHit[];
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
	dropdownType?: string;
	dropdownValue?: string;
}): IDropdownItemProps | undefined => {
	if (!dropdownType || !dropdownValue) return undefined;

	const typeGroup =
		DROPDOWN_VALUES[dropdownType as keyof typeof DROPDOWN_VALUES];
	if (!typeGroup) return undefined;

	return typeGroup[dropdownValue as keyof typeof typeGroup];
};

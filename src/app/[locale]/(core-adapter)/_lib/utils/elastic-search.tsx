import {IElasticResponse} from '@bloovo/web-core/ui';

export const getElasticSearchDropDownPaginationCallback = ({data}: {data: unknown}): unknown[] => {
	return (data as IElasticResponse)?.hits?.hits?.map((hit) => hit) || [];
};

import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {JOB_POST_EXTRA_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';

interface IJobPostExtraFieldsReturns {
	docs: IInputBuilderData[];
	totalDocs: number;
	page: number;
	totalPages: number;
	limit: number;
}

interface IJobPostExtraFieldsListData {
	extraFieldsData?: IJobPostExtraFieldsReturns;
	isLoading: boolean;
}

export const useJobPostExtraFieldsList = (): IJobPostExtraFieldsListData => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const {data: extraFieldsData, isLoading} =
		useKbFetch<IJobPostExtraFieldsReturns>({
			url: `${JOB_POST_EXTRA_FIELDS_API_LINKS.GET_ALL}?${queryString}`
		});

	return {
		extraFieldsData,
		isLoading
	};
};

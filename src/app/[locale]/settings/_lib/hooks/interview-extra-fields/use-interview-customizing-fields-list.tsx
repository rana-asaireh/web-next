import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {INTERVIEW_EXTRA_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {IInterviewExtraFieldsResponse} from '../interview-extra-fields.interface';

export const useInterviewCustomizingFieldsList = (): {
	extraFieldsData?: IInterviewExtraFieldsResponse;
	isLoading: boolean;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const {data: extraFieldsData, isLoading} =
		useKbFetch<IInterviewExtraFieldsResponse>({
			url: `${INTERVIEW_EXTRA_FIELDS_API_LINKS.GET_ALL}?${queryString}`
		});

	return {
		extraFieldsData,
		isLoading
	};
};

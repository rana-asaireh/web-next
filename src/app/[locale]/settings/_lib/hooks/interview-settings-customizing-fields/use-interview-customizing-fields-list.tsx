import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {INTERVIEW_EXTRA_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {IInterviewExtraFieldsResponse} from '@settings/_lib/models/interview-settings-cutomizing-fields.interface';
import {Errors} from '@bloovo/web-core/models';

export const useInterviewCustomizingFieldsList = (): {
	inputFieldsData?: IInterviewExtraFieldsResponse;
	isLoading: boolean;
	errors?: Errors | null;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const {
		data: inputFieldsData,
		isLoading,
		error
	} = useKbFetch<IInterviewExtraFieldsResponse>({
		url: `${INTERVIEW_EXTRA_FIELDS_API_LINKS.GET_ALL}?${queryString}`
	});

	return {
		inputFieldsData,
		isLoading,
		errors: error
	};
};

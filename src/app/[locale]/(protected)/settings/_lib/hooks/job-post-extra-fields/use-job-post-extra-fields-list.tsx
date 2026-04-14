import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {JOB_POST_EXTRA_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {IJobPostExtraFieldsResponse} from '@settings/_lib/models/job-post-extra-fields.interface';
import {Errors} from '@bloovo/web-core/models';

export const useJobPostExtraFieldsList = (): {
	extraFieldsData?: IJobPostExtraFieldsResponse;
	isLoading: boolean;
	errors?: Errors | null;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const {
		data: extraFieldsData,
		isLoading,
		error
	} = useKbFetch<IJobPostExtraFieldsResponse>({
		url: `${JOB_POST_EXTRA_FIELDS_API_LINKS.GET_ALL}?${queryString}`
	});

	return {
		extraFieldsData,
		errors: error,
		isLoading
	};
};

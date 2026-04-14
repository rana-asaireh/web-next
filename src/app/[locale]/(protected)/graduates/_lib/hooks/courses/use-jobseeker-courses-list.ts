import {ICourseListResponse} from '@graduates/_lib/models/courses.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {COURSES_APIS} from '@graduates/_lib/constants/apis';
import {Errors} from '@bloovo/web-core/models';
import {useSearchParams} from 'next/navigation';

const useJobseekerCoursesList = (): {
	coursesList: ICourseListResponse | undefined;
	isLoading: boolean;
	error: Errors | null;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.set('page', '1');
	const queryString = params.toString();
	const {data, error, isLoading} = useKbFetch<ICourseListResponse>({
		url: COURSES_APIS.LIST({queryString})
	});

	return {
		coursesList: data,
		error,
		isLoading
	};
};

export default useJobseekerCoursesList;

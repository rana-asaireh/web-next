import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {COURSE_APIS} from '@graduates/_lib/constants/apis';
import {ICourseListResponse, IUseGetCoursesReturn} from '@graduates/_lib/models/course.interface';

/**
 * Hook to fetch courses from the API.
 * @param {object} params - Hook parameters.
 * @param {string} [params.queryString] - The query string for filtering and pagination.
 * @returns {IUseGetCoursesReturn} Response from useKbFetch including data, isLoading, etc.
 */

//TODO: to be removed on api integration
const useGetCourses = ({queryString}: {queryString?: string} = {}): IUseGetCoursesReturn => {
	const url = COURSE_APIS.SEARCH({queryString});

	return useKbFetch<ICourseListResponse>({
		url
	});
};

export default useGetCourses;

import {useParams} from 'next/navigation';
import {ICourse} from '@graduates/_lib/models/courses.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {COURSES_APIS} from '@graduates/_lib/constants/apis';
import {Errors} from '@bloovo/web-core/models';

/**
 * Hook to fetch a single course by ID for the jobseeker course details page.
 *
 * @returns {IUseJobseekerCourseDetailsReturn} The course data, loading state, and error.
 */
const useJobseekerCourseDetails = (): {
	course: ICourse | undefined;
	isLoading: boolean;
	error: Errors | null;
} => {
	const params = useParams<{id: string}>();
	const courseId = params?.id ?? '';

	const {
		data: course,
		isLoading,
		error
	} = useKbFetch<ICourse>({
		url: COURSES_APIS.GET_BY_ID(courseId),
		shouldHitApi: !!courseId
	});

	return {
		course,
		isLoading,
		error
	};
};

export default useJobseekerCourseDetails;

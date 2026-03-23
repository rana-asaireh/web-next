import {useSearchParams, useRouter} from 'next/navigation';
import {ICourseListItem, ICourseListResponse, IUseCourseListReturn} from '@graduates/_lib/models/courses.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {COURSES_APIS} from '@graduates/_lib/constants/apis';
import {COURSES_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {useCoursesActions} from './use-courses-actions';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

/**
 * Hook to manage the courses list page state and logic.
 *
 * @returns {IUseCourseListReturn} The state and methods for the courses list page.
 */
const useCoursesList = (): IUseCourseListReturn => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const queryString = searchParams.toString();
	const {data, isLoading} = useKbFetch<ICourseListResponse>({
		url: `${COURSES_APIS.LIST({queryString})}`
	});
	const {onSubmit: submitAction} = useCoursesActions();

	const handleAdd = () => {
		router.push(getRouteWithLocale({route: COURSES_ROUTES.CREATE}));
	};

	const handleEdit = (course: ICourseListItem) => {
		router.push(getRouteWithLocale({route: COURSES_ROUTES.UPDATE(course._id)}));
	};

	const handleClickDeleteOrRestore = async ({
		actionType,
		course
	}: {
		actionType: ActionType;
		course: ICourseListItem;
	}) => {
		await submitAction({
			formValue: course,
			actionType: actionType as 'delete' | 'restore'
		});
	};

	const courses =
		data?.hits?.hits?.map((hit) => ({
			...hit._source,
			_id: hit._id
		})) ?? [];

	const totalDocs = data?.hits?.total?.value ?? 0;

	return {
		data,
		courses,
		totalDocs,
		isLoading,
		handleAdd,
		handleEdit,
		handleClickDeleteOrRestore
	};
};

export default useCoursesList;

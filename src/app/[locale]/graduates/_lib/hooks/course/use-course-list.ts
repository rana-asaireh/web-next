import {useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {modals} from '@mantine/modals';
import {ICourse, IUseCourseListReturn} from '@graduates/_lib/models/course.interface';
import {ICourseListResponse} from '@graduates/_lib/models/course.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {COURSE_APIS} from '@graduates/_lib/constants/apis';

/**
 * Hook to manage the courses list page state and logic.
 *
 * @returns {IUseCourseListReturn} The state and methods for the courses list page.
 */
const useCourseList = (): IUseCourseListReturn => {
	const t = useTranslations('courses');
	const searchParams = useSearchParams();
	const queryString = searchParams.toString();
	const {data, isLoading} = useKbFetch<ICourseListResponse>({
		url: COURSE_APIS.LIST({queryString})
	});

	const handleAdd = () => {
		alert('add');
	};

	const handleEdit = () => {
		alert('edit');
	};

	const handleDelete = (course: ICourse) => {
		modals.openConfirmModal({
			title: t('delete_title'),
			children: t('delete_content', {name: course.title}),
			labels: {confirm: t('submit'), cancel: t('cancel')},
			onConfirm: async () => {
				// Action logic will be added here
				alert('Delete course:' + course._id);
			}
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
		handleDelete
	};
};

export default useCourseList;

import {useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {modals} from '@mantine/modals';
import {ICourse, IUseCourseListReturn} from '@graduates/_lib/models/course.interface';
import useGetCourses from './use-get-courses';

/**
 * Hook to manage the courses list page state and logic.
 *
 * @returns {IUseCourseListReturn} The state and methods for the courses list page.
 */
const useCourseList = (): IUseCourseListReturn => {
	const t = useTranslations('course');
	const searchParams = useSearchParams();
	const queryString = searchParams.toString();
	const {data, isLoading} = useGetCourses({queryString});

	const handleAdd = () => {
		alert('add');
	};

	const handleEdit = () => {
		alert('edit');
	};

	const handleDelete = (course: ICourse) => {
		modals.openConfirmModal({
			title: t('delete_title'),
			children: t('delete_content', {name: course.courseTitle}),
			labels: {confirm: t('submit'), cancel: t('cancel')},
			onConfirm: async () => {
				// Action logic will be added here
				alert('Delete course:' + course._id);
			}
		});
	};

	return {
		data,
		isLoading,
		handleAdd,
		handleEdit,
		handleDelete
	};
};

export default useCourseList;

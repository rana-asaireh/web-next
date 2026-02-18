import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {COURSE_APIS} from '@graduates/_lib/constants/apis';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {IUseCourseListActionsReturn, ICourse} from '@graduates/_lib/models/course.interface';
import {useError} from '@bloovo/web-core/hooks';

/**
 * Hook for managing course actions like create, update, delete, and restore.
 *
 * @param {object} options - The hook's configuration options.
 * @param {string} [options.queryString] - The query string used for revalidating the course list via SWR.
 * @param {() => void} [options.closeModal] - An optional function to close a modal after a successful action.
 * @returns {IUseCourseListActionsReturn} An object containing the `onSubmit` async function and the `isSubmitting` boolean state.
 */
export const useCourseListActions = ({
	queryString,
	closeModal
}: {
	queryString?: string;
	closeModal?: () => void;
}): IUseCourseListActionsReturn => {
	const t = useTranslations('course');
	const [isSubmitting, setIsSubmitting] = useState(false);
	const {setErrors} = useError();

	const handleCourseActions = () => {
		return {
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(COURSE_APIS.DELETE({courseId: payload._id, isRestore: false}), {
					method: 'DELETE'
				});
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(COURSE_APIS.DELETE({courseId: payload._id, isRestore: true}), {
					method: 'DELETE'
				});
			}
		};
	};

	const onSubmit = async ({formValue, actionType}: {formValue: FieldValues; actionType: 'delete' | 'restore'}) => {
		setIsSubmitting(true);
		try {
			const actions = handleCourseActions();

			await actions[actionType](formValue);

			showSuccessToast({
				message: getSuccessMessage({actionType, course: formValue as ICourse})
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [COURSE_APIS.SEARCH({queryString})]
			});

			closeModal?.();
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsSubmitting(false);
		}
	};

	const getSuccessMessage = ({actionType, course}: {actionType: ActionType; course: ICourse}): string => {
		const messages: Partial<Record<ActionType, string>> = {
			delete: t('delete_value_success', {value: course.courseTitle}),
			restore: t('restore_value_success', {value: course.courseTitle})
		};

		return messages[actionType] || '';
	};

	return {
		onSubmit,
		isSubmitting
	};
};

export default useCourseListActions;

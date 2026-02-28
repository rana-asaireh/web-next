import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useError} from '@bloovo/web-core/hooks';
import {COURSES_APIS} from '@graduates/_lib/constants/apis';
import {ICoursesActionsProps, ICoursesActionsReturns} from '@graduates/_lib/models/courses.interface';
import {ActionType} from '@core-adapter/_lib/model/form.type';

export const useCoursesActions = ({closeModal}: ICoursesActionsProps): ICoursesActionsReturns => {
	const t = useTranslations('courses');
	const {setErrors} = useError();

	const coursesActions = () => {
		return {
			create: async (payload: FieldValues) => {
				await kbFetch(COURSES_APIS.CREATE, {
					method: 'POST',
					payload
				});
			},
			update: async ({_id, ...payload}: FieldValues) => {
				await kbFetch(COURSES_APIS.UPDATE(_id!), {
					method: 'PUT',
					payload
				});
			},
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(COURSES_APIS.DELETE(payload._id, false), {
					method: 'DELETE'
				});
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(COURSES_APIS.DELETE(payload._id, true), {
					method: 'DELETE'
				});
			}
		};
	};

	const successMessageMap: Record<ActionType, (name: string) => string> = {
		create: (name) => t('course_created_successfully', {name}),
		update: (name) => t('course_updated_successfully', {name}),
		delete: (name) => t('course_deleted_successfully', {name}),
		restore: (name) => t('course_restored_successfully', {name})
	};

	const onSubmit = async ({formValue, actionType}: {formValue: FieldValues; actionType: ActionType}) => {
		try {
			const actions = coursesActions();
			await actions[actionType](formValue);

			showSuccessToast({
				message: successMessageMap[actionType](formValue.title)
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [`${COURSES_APIS.LIST}`]
			});
			closeModal?.();
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	return {
		onSubmit
	};
};

export default useCoursesActions;

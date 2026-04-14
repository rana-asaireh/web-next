import {useTranslations} from 'next-intl';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {revalidateByBaseApiKeys, revalidateByExactMatchApiKeys} from '@core-adapter/_lib/utils/swr';
import {useError, useRouteHistory} from '@bloovo/web-core/hooks';
import {COURSES_APIS} from '@graduates/_lib/constants/apis';
import {ICoursesActionsReturns} from '@graduates/_lib/models/courses.interface';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {COURSES_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {useRouter} from 'next/navigation';

export const useCoursesActions = (): ICoursesActionsReturns => {
	const t = useTranslations('courses');
	const router = useRouter();
	const {redirectToPreviousRoute} = useRouteHistory({router});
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
				message: successMessageMap[actionType](formValue.basic_details?.title || formValue.title)
			});

			if (['update', 'create'].includes(actionType)) {
				await revalidateByExactMatchApiKeys({
					keysToRevalidate: [COURSES_APIS.LIST()],
					revalidate: true
				});
				if (actionType === 'update') {
					await revalidateByExactMatchApiKeys({
						keysToRevalidate: [COURSES_APIS.GET_BY_ID(formValue._id)]
					});
				}
				redirectToPreviousRoute({defaultRoute: getRouteWithLocale({route: COURSES_ROUTES.LIST})});
			} else if (['delete', 'restore'].includes(actionType)) {
				await revalidateByBaseApiKeys({
					keysToRevalidate: [COURSES_APIS.LIST()]
				});
			}
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	return {
		onSubmit
	};
};

export default useCoursesActions;

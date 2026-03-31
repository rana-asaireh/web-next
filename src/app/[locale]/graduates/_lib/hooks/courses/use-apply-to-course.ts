import {useTransition} from 'react';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {COURSES_APIS} from '@graduates/_lib/constants/apis';

const useApplyToCourse = (): {
	applyToCourse: (courseId: string) => void;
	isApplying: boolean;
} => {
	const t = useTranslations('courses');
	const {setErrors} = useError();
	const [isApplying, startTransition] = useTransition();

	const applyToCourse = (courseId: string): void => {
		startTransition(async () => {
			try {
				await kbFetch(COURSES_APIS.APPLY_COURSE, {
					method: 'POST',
					payload: {course: courseId}
				});

				showSuccessToast({
					message: t('apply_success')
				});

				await revalidateByBaseApiKeys({
					keysToRevalidate: [COURSES_APIS.LIST(), COURSES_APIS.GET_BY_ID(courseId)]
				});
			} catch (error) {
				setErrors(error as Errors);
			}
		});
	};

	return {
		applyToCourse,
		isApplying
	};
};

export default useApplyToCourse;

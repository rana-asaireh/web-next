import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {ICoursesFormValues, IUseCoursesFormReturn} from '@graduates/_lib/models/courses.interface';
import {useCoursesActions} from '@graduates/_lib/hooks/course-form/use-courses-actions';
import {useRouteHistory} from '@bloovo/web-core/hooks';
import {useRouter} from 'next/navigation';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {COURSES_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {useTranslations, useLocale} from 'next-intl';
import {
	getCourseAccessSettingsSchema,
	getCourseLanguagesInputsSchema,
	getCourseDetailsSchema,
	getCourseBasicDetailsSchema
} from '@graduates/_lib/utils/courses.schema';
import {getDefaultApplicationStagesSchema} from '@jobs/_lib/utils/application-stages/application-stages.schema';

export const useCoursesForm = ({
	courseData,
	courseIdSuggestion,
	defaultLanguage
}: {
	courseData?: ICoursesFormValues;
	courseIdSuggestion?: number;
	defaultLanguage: string;
}): IUseCoursesFormReturn => {
	const t = useTranslations('courses');
	const locale = useLocale();
	const {onSubmit: onFormSubmit} = useCoursesActions({});
	const router = useRouter();
	const {redirectToPreviousRoute} = useRouteHistory({router});

	const inputSchemas = [
		...getCourseBasicDetailsSchema({
			t,
			locale,
			isDefaultLanguage: true,
			activeTab: defaultLanguage,
			isOnsite: true
		}),
		...getCourseAccessSettingsSchema({t}),
		...getDefaultApplicationStagesSchema({t, locale}),
		getCourseLanguagesInputsSchema({locale, t}),
		...getCourseDetailsSchema({t, activeTab: defaultLanguage, isDefaultLanguage: true}).map((x) => x.schema)
	];

	const form = useZodForm<ICoursesFormValues>({
		inputSchema: inputSchemas,
		defaultValues: (courseData || {
			course_id: courseIdSuggestion?.toString() || '',
			location_type: 'online',
			visible_to_jobseeker: 'yes',
			internal_hiring: 'no',
			languages: []
		}) as unknown as ICoursesFormValues,
		validateDependencyFields: true
	});

	const onSubmit = async (data: ICoursesFormValues): Promise<void> => {
		const defaultLangData = data.translations?.[defaultLanguage] || {};
		const payload = {
			...data,
			title: defaultLangData?.title || undefined,
			description: defaultLangData?.description || undefined,
			key_features: defaultLangData?.key_features || undefined,
			main_objectives: defaultLangData?.main_objectives || undefined,
			visible_to_jobseeker: data.visible_to_jobseeker === 'yes' ? true : false,
			...(courseData ? {_id: courseData._id} : {})
		};
		await onFormSubmit({formValue: payload, actionType: courseData ? 'update' : 'create'});
		redirectToPreviousRoute({defaultRoute: getRouteWithLocale({route: COURSES_ROUTES.LIST})});
	};

	return {
		form,
		isSubmitting: form.formState.isSubmitting,
		onSubmit
	};
};

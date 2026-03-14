import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {ICoursesFormValues, IUseCoursesFormReturn} from '@graduates/_lib/models/courses.interface';
import {useCoursesActions} from '@graduates/_lib/hooks/courses/use-courses-actions';
import {useTranslations, useLocale} from 'next-intl';
import {
	getCourseAccessSettingsSchema,
	getCourseLanguagesInputsSchema,
	getCourseDetailsSchema,
	getCourseBasicDetailsSchema,
	getCourseDefaultValues
} from '@graduates/_lib/utils/courses.schema';
import {getDefaultApplicationStagesSchema} from '@jobs/_lib/utils/application-stages/application-stages-form-selector.schema';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {IKbTab} from '@bloovo/web-core/ui';

export const useCoursesForm = ({
	courseData,
	courseIdSuggestion,
	defaultLanguage,
	languageTabs
}: {
	courseData?: ICoursesFormValues;
	courseIdSuggestion?: number;
	defaultLanguage: string;
	languageTabs: IKbTab[];
}): IUseCoursesFormReturn => {
	const t = useTranslations('courses');
	const locale = useLocale();
	const {settings: {stage_templates_enabled: isStageTemplateEnabled} = {}} = useWebsiteSettings();
	const {onSubmit: onFormSubmit} = useCoursesActions();
	const inputSchemas = [
		...languageTabs.flatMap(({value}) =>
			getCourseBasicDetailsSchema({
				t,
				locale,
				isDefaultLanguage: value === defaultLanguage,
				activeTab: value,
				isOnsite: true
			})
		),
		...getCourseAccessSettingsSchema({t}),
		...getDefaultApplicationStagesSchema({t, locale, isStageTemplateEnabled}),
		getCourseLanguagesInputsSchema({locale, t}),
		...getCourseDetailsSchema({t, activeTab: defaultLanguage, isDefaultLanguage: true}).map(({schema}) => schema)
	];
	const form = useZodForm<ICoursesFormValues>({
		inputSchema: inputSchemas,
		defaultValues: getCourseDefaultValues({languageTabs, courseData, courseIdSuggestion}),
		validateDependencyFields: true
	});

	const onSubmit = async (data: ICoursesFormValues): Promise<void> => {
		const defaultLangData = data.translations?.[defaultLanguage] || {};
		const payload = {
			...data,
			basic_details: {
				...data.basic_details,
				title: defaultLangData?.title || data.basic_details?.title || undefined,
				description: defaultLangData?.description || data.basic_details?.description || undefined,
				key_features: defaultLangData?.key_features || data.basic_details?.key_features || undefined,
				main_objectives: defaultLangData?.main_objectives || data.basic_details?.main_objectives || undefined
			},
			extra_details: {
				...data.extra_details,
				job_city: data.extra_details?.job_city ? [data.extra_details.job_city] : []
			},
			visible_to_jobseeker: data.visible_to_jobseeker === 'yes',
			...(courseData ? {_id: courseData._id} : {})
		};
		await onFormSubmit({formValue: payload, actionType: courseData ? 'update' : 'create'});
	};

	return {
		form,
		isSubmitting: form.formState.isSubmitting,
		onSubmit
	};
};

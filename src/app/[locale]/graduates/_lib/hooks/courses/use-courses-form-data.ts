import {IKbTab} from '@bloovo/web-core/ui';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useLanguages} from '@settings/_lib/hooks/use-languages';
import {ICourse, ICoursesFormValues, IUseCoursesFormDataReturn} from '@graduates/_lib/models/courses.interface';
import {COURSES_APIS} from '@graduates/_lib/constants/apis';

export const useCoursesFormData = ({
	courseId = ''
}: {
	courseId?: string;
} = {}): IUseCoursesFormDataReturn => {
	const {languages, defaultLanguage, isLoading: isLanguagesLoading} = useLanguages();
	const {data: courseData, isLoading: isCourseDataLoading} = useKbFetch<ICourse>({
		url: COURSES_APIS.GET_BY_ID(courseId),
		shouldHitApi: !!courseId
	});
	const {data: courseIdSuggestion, isLoading: isCourseIdSuggestionLoading} = useKbFetch<{course_id: number}>({
		url: COURSES_APIS.ID_SUGGESTION,
		shouldHitApi: !courseId
	});

	const isLoading = isLanguagesLoading || isCourseDataLoading || isCourseIdSuggestionLoading;

	const languageTabs: IKbTab[] = languages.map((language) => ({
		value: language.abbreviation,
		label: language.native_name
	}));

	const courseDataDefaultValues = courseId
		? {
				...courseData,
				visible_to_jobseeker: courseData?.visible_to_jobseeker ? 'yes' : 'no',
				stages_clone: courseData?.stages_clone?.map((stage) => stage._id) || [],
				country: courseData?.country?._id,
				city: courseData?.city?._id,
				sector: courseData?.sector?._id,
				functional_area: courseData?.functional_area?._id,
				languages: courseData?.languages?.map(({language, level}) => ({language: language._id, level})) || []
			}
		: {
				course_id: courseIdSuggestion?.toString() || '',
				location_type: 'online',
				visible_to_jobseeker: 'yes',
				internal_hiring: 'no'
			};

	return {
		courseData: courseDataDefaultValues as ICoursesFormValues,
		courseIdSuggestion: courseIdSuggestion?.course_id,
		defaultLanguage: defaultLanguage?.abbreviation || 'EN',
		languageTabs,
		isLoading
	};
};

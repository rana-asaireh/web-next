import {IKbTab} from '@bloovo/web-core/ui';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useLanguages} from '@settings/_lib/hooks/use-languages';
import {ICourse, IUseCoursesFormDataReturn} from '@courses/_lib/models/courses.interface';
import {COURSES_APIS} from '@courses/_lib/constants/apis.constant';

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
	const {data: courseCodeSuggestion, isLoading: isCourseCodeSuggestionLoading} = useKbFetch<{course_code: number}>({
		url: COURSES_APIS.COURSE_CODE_SUGGESTIONS,
		shouldHitApi: !courseId
	});

	const isLoading = isLanguagesLoading || isCourseDataLoading || isCourseCodeSuggestionLoading;

	const languageTabs: IKbTab[] = languages.map((language) => ({
		value: language.abbreviation,
		label: language.native_name
	}));

	return {
		courseData,
		courseCodeSuggestion: courseCodeSuggestion?.course_code,
		defaultLanguage: defaultLanguage?.abbreviation || 'EN',
		languageTabs,
		isLoading
	};
};

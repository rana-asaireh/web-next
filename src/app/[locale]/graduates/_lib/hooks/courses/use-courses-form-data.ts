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
	const {data: courseIdSuggestion, isLoading: isCourseIdSuggestionLoading} = useKbFetch<{job_code: number}>({
		url: COURSES_APIS.CODE_SUGGESTION,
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
				extra_details: {
					...courseData?.extra_details,
					job_country: courseData?.extra_details?.job_country?._id,
					job_city: courseData?.extra_details?.job_city?.[0]?._id,
					sector: courseData?.extra_details?.sector?._id,
					functional_area: courseData?.extra_details?.functional_area?._id
				},
				preferable: {
					languages:
						courseData?.preferable?.languages?.map(({language, level}) => ({
							language: language._id,
							level
						})) || []
				}
			}
		: {
				job_code: courseIdSuggestion?.toString() || '',
				basic_details: {
					location_type: 'online'
				},
				extra_details: {
					internal_hiring: 'no'
				},
				preferable: {
					languages: []
				},
				visible_to_jobseeker: 'yes'
			};

	return {
		courseData: courseDataDefaultValues as ICoursesFormValues,
		courseIdSuggestion: courseIdSuggestion?.job_code,
		defaultLanguage: defaultLanguage?.abbreviation || 'EN',
		languageTabs,
		isLoading
	};
};

import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {ICourse, ICoursesFormValues, IUseCoursesFormReturn} from '@graduates/_lib/models/courses.interface';

export const useCoursesForm = ({
	courseData,
	courseCodeSuggestion,
	defaultLanguage: _defaultLanguage
}: {
	courseData?: ICourse;
	courseCodeSuggestion?: number;
	defaultLanguage: string;
}): IUseCoursesFormReturn => {
	const form = useZodForm<ICoursesFormValues>({
		inputSchema: [],
		defaultValues: courseData
			? courseData
			: ({
					course_id: courseCodeSuggestion || '1'
				} as ICoursesFormValues)
	});

	const onSubmit = async (data: ICoursesFormValues): Promise<void> => {
		alert(JSON.stringify(data, null, 2));
	};

	return {
		form,
		onSubmit
	};
};

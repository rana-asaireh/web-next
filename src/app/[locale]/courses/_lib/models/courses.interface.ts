import {IKbTab} from '@bloovo/web-core/ui';
import {UseFormReturn} from 'react-hook-form';

export interface ICourse {
	_id: string;
	title: string;
	course_id: string;
	organization_structure: string;
	country: string;
}

export interface IUseCoursesFormDataReturn {
	courseData?: ICourse;
	courseCodeSuggestion?: number;
	defaultLanguage: string;
	languageTabs: IKbTab[];
	isLoading: boolean;
}

export interface ICourseFormProps extends Omit<IUseCoursesFormDataReturn, 'isLoading'> {}
export interface ICoursesFormValues {
	title: string;
	course_id: string;
	organization_structure: string;
	country: string;
	city: string;
}
export interface IUseCoursesFormReturn {
	form: UseFormReturn<ICoursesFormValues>;
	onSubmit: (data: ICoursesFormValues) => Promise<void>;
}

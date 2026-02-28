import {IKbTab} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';
import {UseFormReturn} from 'react-hook-form';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {IBaseLookup} from '@settings/_lib/models/lookups.interface';
import {IApplicationStage} from '@jobs/_lib/models/application-stages.interface';

export interface ICourseLanguage {
	language: IBaseLookup;
	level: string;
}

export interface ICourseTranslation {
	title?: string;
	description?: string;
	key_features?: string;
	main_objectives?: string;
}

interface ICourseCommon {
	course_id: string;
	location_type: 'online' | 'onsite';
	training_partner: string;
	program_duration: string;
	internal_hiring: string;
	stage_template: string;
	translations: Record<string, ICourseTranslation>;
}

export interface ICourse extends ICourseCommon {
	_id: string;
	course_number: number;
	title: string;
	country: IBaseLookup;
	city: IBaseLookup;
	sector: IBaseLookup;
	functional_area: IBaseLookup;
	start_date: string;
	stages_clone: IApplicationStage[];
	languages: ICourseLanguage[];
	end_date: string;
	visible_to_jobseeker: boolean | string;
	description: string;
	key_features: string;
	main_objectives: string;
	employer: string;
}

export interface ICoursesFormValues extends ICourseCommon {
	_id?: string;
	title: string;
	country: string;
	city: string;
	sector: string;
	languages: {language: string; level: string}[];
	functional_area: string;
	stages_clone: string[];
	start_date: Date | string;
	end_date: Date | string;
	visible_to_jobseeker: string;
}

export interface IUseCoursesFormDataReturn {
	courseData?: ICoursesFormValues;
	courseIdSuggestion?: number;
	defaultLanguage: string;
	languageTabs: IKbTab[];
	isLoading: boolean;
}

export interface ICourseFormProps extends Omit<IUseCoursesFormDataReturn, 'isLoading'> {}

export interface IUseCoursesFormReturn {
	form: UseFormReturn<ICoursesFormValues>;
	isSubmitting: boolean;
	onSubmit: (data: ICoursesFormValues) => Promise<void>;
}

export interface ICoursesActionsProps {
	closeModal?: () => void;
}

export interface ICoursesActionsReturns {
	onSubmit: ({formValue, actionType}: {formValue: FieldValues; actionType: ActionType}) => Promise<void>;
}

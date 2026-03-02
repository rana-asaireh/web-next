import {IElasticResponse, IKbListCardItem, IKbTab, ITranslations} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';
import {UseFormReturn} from 'react-hook-form';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {IBaseLookup} from '@settings/_lib/models/lookups.interface';
import {IApplicationStage} from '@jobs/_lib/models/application-stages.interface';

// ── Shared Types ──

export type ICourseLocationType = 'online' | 'onsite';
export type ICourseInternalHiring = 'yes' | 'no' | 'both';

// ── Form / Detail Interfaces ──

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
	location_type: ICourseLocationType;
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

export interface ICoursesActionsReturns {
	onSubmit: ({formValue, actionType}: {formValue: FieldValues; actionType: ActionType}) => Promise<void>;
}

// ── List / Elastic Response Interfaces ──

export interface ICourseLanguageEntry {
	_id: string;
	language: ITranslations;
	level: string;
}

export interface ICourseStageClone {
	_id: string;
	order: number;
	name: string;
	translations: ITranslations;
	applications_count: number;
}

export interface ICourseAuditUser {
	_id?: string;
	first_name?: string;
	middle_name?: string;
	last_name?: string;
	full_name?: string;
	type?: string;
	at: string;
}

export interface ICourseListItem extends IKbListCardItem {
	_id: string;
	course_number: number;
	title: string;
	course_id: string;
	location_type: ICourseLocationType;
	country: ITranslations;
	city: ITranslations;
	sector: ITranslations;
	functional_area: ITranslations;
	start_date: string;
	end_date: string;
	languages: ICourseLanguageEntry[];
	visible_to_jobseeker: boolean;
	internal_hiring: ICourseInternalHiring;
	stages_clone?: ICourseStageClone[];
	stage_template?: string;
	description?: string;
	key_features?: string;
	main_objectives?: string;
	translations: ITranslations;
	created_by?: ICourseAuditUser;
	updated_by?: ICourseAuditUser;
	deleted?: boolean;
	created_at?: string;
	updated_at?: string;
	program_duration?: string;
	canEdit?: boolean;
}

export interface ICourseListResponse extends IElasticResponse {
	hits?: {
		hits: {
			_id: string;
			_source: ICourseListItem;
		}[];
		total: {value: number; relation: string};
	};
}

export interface IUseCourseListReturn {
	data: ICourseListResponse | undefined;
	courses: ICourseListItem[];
	totalDocs: number;
	isLoading: boolean;
	handleAdd: () => void;
	handleEdit: (course: ICourseListItem) => void;
	handleClickDeleteOrRestore: (params: {actionType: ActionType; course: ICourseListItem}) => Promise<void>;
}

export interface ICourseListHeaderProps {
	onClickAdd: () => void;
}

export interface ICourseItemProps {
	course: ICourseListItem;
	onEdit: (course: ICourseListItem) => void;
	onClickDeleteOrRestore: (params: {actionType: ActionType; course: ICourseListItem}) => Promise<void>;
}

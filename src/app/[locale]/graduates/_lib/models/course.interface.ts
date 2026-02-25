import {IElasticResponse, IKbListCardItem, ITranslations, TranslationDetails} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {ICourseInternalHiring, ICourseLocationType} from './course.type';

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

export interface ICourseTranslationFields extends TranslationDetails {
	title?: string;
	description?: string;
	key_features?: string;
	main_objectives?: string;
}

export interface ICourseTranslations extends ITranslations {
	EN?: ICourseTranslationFields;
	AR?: ICourseTranslationFields;
}

export interface ICourse extends IKbListCardItem {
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
			_source: ICourse;
		}[];
		total: {value: number; relation: string};
	};
}

export interface IUseCourseListReturn {
	data: ICourseListResponse | undefined;
	courses: ICourse[];
	totalDocs: number;
	isLoading: boolean;
	handleAdd: () => void;
	handleEdit: (course: ICourse) => void;
	handleClickDeleteOrRestore: (params: {actionType: ActionType; course: ICourse}) => Promise<void>;
}

export interface ICourseListHeaderProps {
	onClickAdd: () => void;
}

export interface ICourseItemProps {
	course: ICourse;
	onEdit: (course: ICourse) => void;
	onClickDeleteOrRestore: (params: {actionType: ActionType; course: ICourse}) => Promise<void>;
}

export interface IUseCourseListActionsReturn {
	onSubmit: (params: {formValue: FieldValues; actionType: 'delete' | 'restore'}) => Promise<void>;
	isSubmitting: boolean;
}

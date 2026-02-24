import {IElasticResponse, IKbListCardItem, ITranslations, TranslationDetails} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';

// ─── Shared Translated Field ─────────────────────────────────────────────────
export interface ICourseTranslatedField {
	_id: string;
	job_post: string;
	translations: ITranslations;
}

// ─── Language Entry ───────────────────────────────────────────────────────────
export interface ICourseLanguageEntry {
	_id: string;
	language: ICourseTranslatedField;
	level: string;
}

// ─── Stage Clone ──────────────────────────────────────────────────────────────
export interface ICourseStageTranslations {
	AR?: {name: string};
	EN?: {name: string};
}

export interface ICourseStageClone {
	_id: string;
	order: number;
	name: string;
	translations: ICourseStageTranslations;
	applications_count: number;
}

// ─── Creator / Updater ────────────────────────────────────────────────────────
export interface ICourseAuditUser {
	_id?: string;
	first_name?: string;
	middle_name?: string;
	last_name?: string;
	full_name?: string;
	type?: string;
	at: string;
}

// ─── Location & Hiring Types ──────────────────────────────────────────────────
export type ICourseLocationType = 'online' | 'onsite';
export type ICourseInternalHiring = 'yes' | 'no' | 'both';

// ─── Course Translations ──────────────────────────────────────────────────────
// Extends TranslationDetails so it remains assignable to ITranslations (required by IKbListCardItem)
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

// ─── Main Course Model ────────────────────────────────────────────────────────
export interface ICourse extends IKbListCardItem {
	_id: string;
	course_number: number;
	title: string;
	course_id: string;
	location_type: ICourseLocationType;
	country: ICourseTranslatedField;
	city: ICourseTranslatedField;
	sector: ICourseTranslatedField;
	functional_area: ICourseTranslatedField;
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
	translations: ICourseTranslations;
	created_by?: ICourseAuditUser;
	updated_by?: ICourseAuditUser;
	deleted?: boolean;
	created_at?: string;
	updated_at?: string;
	canEdit?: boolean;
}

// ─── Elastic Hits (typed _source) ───────────────────────────────────────────────────
interface ICourseElasticHit {
	_id: string;
	_source: ICourse;
}

interface ICourseElasticHits {
	hits: ICourseElasticHit[];
	total: {value: number; relation: string};
}

// ─── API Response ──────────────────────────────────────────────────────
export interface ICourseListResponse extends IElasticResponse {
	hits?: ICourseElasticHits;
}

// ─── Hook Return Types ────────────────────────────────────────────────────────
export interface IUseCourseListReturn {
	data: ICourseListResponse | undefined;
	courses: ICourse[];
	totalDocs: number;
	isLoading: boolean;
	handleAdd: () => void;
	handleEdit: (course: ICourse) => void;
	handleDelete: (course: ICourse) => void;
}

export interface ICourseListHeaderProps {
	onClickAdd: () => void;
}

export interface ICourseItemProps {
	course: ICourse;
	index: number;
	onEdit: (course: ICourse) => void;
	onDelete: (course: ICourse) => void;
}

export interface IUseCourseListActionsReturn {
	onSubmit: (params: {formValue: FieldValues; actionType: 'delete' | 'restore'}) => Promise<void>;
	isSubmitting: boolean;
}

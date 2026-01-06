import {ITranslation} from '@bloovo/web-core/models';
import {IElasticResponse, IKbListCardItem, InputSchema} from '@bloovo/web-core/ui';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {UseFormReturn, FieldArrayWithId, UseFieldArrayRemove, FieldValues} from 'react-hook-form';
import {MatchingFormulaItemPath} from './hiring-program.type';

export interface IStageTemplate {
	_id: string;
	name: string;
	name_ar?: string;
	name_en?: string;
}

export interface IMatchingFormula {
	field: string;
	sub_field?: string;
	relation: string;
	value: string[];
	is_internal_data_hub: boolean;
	is_relative: boolean;
	is_job_level_related: boolean;
	compare_from_job_post: boolean;
	salary_scale_level: string;
	comparison_order: string;
	job_level_mismatch_comparison_order?: number;
	jobpost_dropdown: string;
}

export interface IJobseekerFieldOption {
	_id: string;
	option: string;
}

export interface IJobseekerField {
	_id: string;
	key: string;
	label: string;
	type: string;
	validations?: {
		exists?: boolean;
		isFloat?: boolean;
	};
	dropdown_values_key?: string;
	options?: IJobseekerFieldOption[];
	children?: IJobseekerField[];
	placeholder?: string;
	config?: {
		with_order?: boolean;
		custom_hint?: string;
		custom_hint_variable?: string;
	};
}

export interface IJobseekerFieldsList extends IElasticResponse {
	docs: IJobseekerField[];
}

export interface ISalaryScaleLevel {
	_id: string;
	name: string;
}

export interface IHiringProgram {
	_id: string;
	name: string;
	name_ar: string;
	name_en: string;
	internal_hiring: string;
	stage_template?: string;
	deleted: boolean;
	created_at: string;
}

export interface IHiringProgramDetail extends IHiringProgram {
	translations?: ITranslation;
	matching_formula: IMatchingFormula[];
}

export interface IHiringProgramList extends IElasticResponse {
	docs: IHiringProgram[];
}

export interface IUseHiringProgramListReturn {
	hiringProgramListData: IHiringProgramList | undefined;
	isLoadingHiringProgramList: boolean;
	hiringProgramListError: Error | null;
}

export interface IUseHiringProgramActionsReturn {
	hiringProgramActions: ({id}: {id?: string}) => FormActionHandlers;
	onSubmit: ({
		formValue,
		actionType
	}: {
		formValue: FieldValues;
		actionType: keyof FormActionHandlers;
	}) => Promise<void>;
	onClickEditButton: ({item}: {item: IKbListCardItem}) => void;
	onClickDeleteButton: (params: {actionType: string; item: IKbListCardItem}) => Promise<void>;
	onClickCreateButton: () => void;
	isSubmittingHiringProgram: boolean;
}

export interface IHiringProgramFormData {
	name: string;
	arabicName: string;
	internal_hiring: string;
	stage_template?: string;
	matching_formula: IMatchingFormula[];
	translations: ITranslation;
}

export interface IHiringProgramPayload {
	name: string;
	internal_hiring: string;
	stage_template?: string;
	translations: ITranslation;
	matching_formula: IMatchingFormula[];
}

export interface IUseHiringProgramFormReturn {
	form: UseFormReturn<IHiringProgramFormData>;
	isSubmittingHiringProgram: boolean;
	onSubmit: (data: IHiringProgramFormData) => Promise<void>;
}

// ============================================
// Component Props
// ============================================
export interface IHiringProgramFormProps {
	hiringProgramData?: IHiringProgramDetail;
}

export interface IHiringProgramFormulaItemProps {
	formulaFieldIndex: number;
	namePrefix: MatchingFormulaItemPath;
	onRemove: () => void;
}

export interface IGenericFormulaHookReturn {
	show: boolean;
	schema: InputSchema;
	inputKey?: string;
}

export interface IUnifiedFormulaHookProps {
	namePrefix: MatchingFormulaItemPath;
	formulaFieldIndex: number;
	jobseekerFields: IJobseekerField[];
}

export interface IGenericFormulaInputProps {
	namePrefix: MatchingFormulaItemPath;
	formulaFieldIndex: number;
	useHook: (props: IUnifiedFormulaHookProps) => IGenericFormulaHookReturn;
	onInputChange?: () => void;
}

export interface IUseHiringProgramFormulaListReturn {
	formulaFields: FieldArrayWithId<IHiringProgramFormData, 'matching_formula', 'id'>[];
	jobseekerFields: IJobseekerField[];
	isLoadingJobseekerFields: boolean;
	handleAddFormula: () => void;
	handleRemoveFormula: UseFieldArrayRemove;
}

export interface IFieldTypeInfo {
	fieldType?: string;
	isFloat?: boolean;
	dropdownValuesKey?: string;
	hasOrder?: boolean;
}

// ============================================
// Comparison Values Utility Interfaces
// ============================================

/**
 * Represents the resolved effective field for comparison values.
 *
 * This interface captures the result of resolving which field should be used
 * for building comparison values options. The resolution logic differs based
 * on whether the selected field is composite (has children) or non-composite.
 *
 * Resolution Rules:
 * | Main Field Type | Sub-field Selected? | Effective Field |
 * |-----------------|---------------------|-----------------|
 * | None selected   | N/A                 | null            |
 * | Non-composite   | N/A                 | Main field      |
 * | Composite       | No                  | null            |
 * | Composite       | Yes                 | Sub-field       |
 */
export interface IEffectiveFieldInfo {
	/** The resolved field to use for building comparison values (null if not resolvable) */
	field: IJobseekerField | null;
	/** The type of the effective field (e.g., 'dropdown_values', 'dropdown_list', 'text_input', 'date') */
	fieldType?: string;
	/** Predefined options for dropdown_list type fields */
	fieldOptions?: IJobseekerFieldOption[];
	/** API key for dropdown_values type fields (e.g., 'skills', 'cities', 'education_levels') */
	dropdownValuesKey?: string;
	/** True if the effective field is a sub-field of a composite parent */
	isFromCompositeParent: boolean;
	/**
	 * Unique identifier for the effective field.
	 * - For non-composite fields: the field's _id
	 * - For composite sub-fields: the sub-field's key
	 *
	 * Used to check if the field has changed from the initially saved value.
	 */
	fieldIdentifier?: string;
}

/**
 * Parameters for checking if the effective field is unchanged from saved data.
 */
export interface IIsEffectiveFieldUnchangedParams {
	effectiveField: IJobseekerField | null;
	isFromCompositeParent: boolean;
	/** Field ID from formState.defaultValues */
	defaultFieldId?: string;
	/** Sub-field key from formState.defaultValues */
	defaultSubFieldKey?: string;
}

export interface IBuildComparisonValuesStaticOptionsParams {
	isDropdownValuesType: boolean;
	fieldOptions?: IJobseekerFieldOption[];
	/** Comparison values from formState.defaultValues */
	defaultComparisonValues?: string[];
	isFieldUnchanged: boolean;
	isCreatable: boolean;
}

export interface IBuildComparisonValuesDropdownConfigParams {
	isDropdownValuesType: boolean;
	dropdownValuesKey?: string;
	isPredefinedLookup: boolean;
	countryValue?: string;
	isCountryDependentField: boolean;
}

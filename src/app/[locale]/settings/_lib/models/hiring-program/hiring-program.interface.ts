import {ITranslateFunction, ITranslation} from '@bloovo/web-core/models';
import {IElasticResponse, IKbListCardItem, IKbListSecondaryCardActions, InputSchema} from '@bloovo/web-core/ui';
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

export interface IJobseekerFieldChild {
	key: string;
	label: string;
	type: string;
	validations?: {
		exists?: boolean;
		isFloat?: boolean;
	};
	dropdown_values_key?: string;
	options?: IJobseekerFieldOption[];
	config?: {
		with_order?: boolean;
	};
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
	children?: IJobseekerFieldChild[];
	config?: {
		with_order?: boolean;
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

export interface IHiringProgramCardProps {
	item: IHiringProgram;
	onClickEdit: ({item}: {item: IKbListCardItem}) => void;
}

export interface IUseHiringProgramCardActionsReturn {
	actionsItem: IKbListSecondaryCardActions['item'];
	t: ITranslateFunction;
	handleClickEdit: () => void;
	handleClickDeleteOrRestore: (actionType: 'delete' | 'restore') => Promise<void>;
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
	jobseekerFields: IJobseekerField[];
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

export interface IGenericFormulaInputProps extends IUnifiedFormulaHookProps {
	useHook: (props: IUnifiedFormulaHookProps) => IGenericFormulaHookReturn;
}

export interface IUseHiringProgramFormulaListReturn {
	formulaFields: FieldArrayWithId<IHiringProgramFormData, 'matching_formula', 'id'>[];
	jobseekerFields: IJobseekerField[];
	isLoadingJobseekerFields: boolean;
	handleAddFormula: () => void;
	handleRemoveFormula: UseFieldArrayRemove;
}

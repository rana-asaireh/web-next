import {IElasticResponse, IKbListCardItem, InputSchema, ITranslations} from '@bloovo/web-core/ui';
import {Errors} from '@bloovo/web-core/models';
import {FieldArrayWithId, UseFieldArrayAppend, UseFieldArrayRemove, UseFormReturn} from 'react-hook-form';
import {ActionsType} from '@users/_lib/models/users-group/users-group.types';

export interface ISalaryScaleItem {
	_id: string;
	name: string;
	order: number;
	units: ISalaryScaleUnit[];
}
export interface ISalaryScaleLevel {
	_id: string;
	name: string;
	order: number;
	deleted: boolean;
	units: ISalaryScaleUnit[];
}

export interface ISalaryScaleUnit extends IKbListCardItem {
	_id: string;
	name: string;
	parent?: string;
	level?: string | ISalaryScaleLevel;
	translations: ITranslations;
	deleted: boolean;
	created_at: string;
	created_by?: ICreatedBy;
	approvers?: IApprover[];
}

export interface IApprover {
	_id: string;
	full_name?: string;
	name?: string;
}

export interface ICreatedBy {
	_id: string;
	name: string;
}

export interface ISalaryScaleUnitsModel extends IElasticResponse {
	docs: ISalaryScaleUnit[];
}

export interface ISalaryScaleLevelFormValues {
	salaryScaleLevelsCounter: number;
	levels: ISalaryScaleLevelInput[];
}

export interface ISalaryScaleLevelInput {
	name: string;
	id?: string;
	order?: number;
}

export interface ISalaryScaleLevelUpdatePayload {
	levels: ISalaryScaleLevelInput[];
	main: boolean;
}
export interface ISalaryScaleCounterProps {
	fields: FieldArrayWithId<ISalaryScaleLevelFormValues, 'levels', 'id'>[];
	append: UseFieldArrayAppend<ISalaryScaleLevelFormValues, 'levels'>;
	remove: UseFieldArrayRemove;
}
export interface IUseSalaryScaleStructureReturn extends ISalaryScaleCounterProps {
	salaryScaleLevels: ISalaryScaleLevel[];
	isLoading: boolean;
	isSubmitLoading: boolean;
	error: Error | null;
	updateSalaryScaleLevels: (data: ISalaryScaleLevelFormValues) => Promise<void>;
	methods: UseFormReturn<ISalaryScaleLevelFormValues>;
	stepperSteps: {_id: string; label: string; subLabel: string}[];
	disabledSubmitForm: boolean;
}

export interface ISalaryScaleLevelsListProps {
	fields: FieldArrayWithId<ISalaryScaleLevelFormValues, 'levels', 'id'>[];
}

// Salary Scale Units Interfaces
export interface ISalaryScaleUnitFormValues {
	level: string;
	unit_name_ar: string;
	unit_name_en: string;
	approvers?: string[];
	parent?: string;
}

export interface ISalaryScaleUnitSubmitPayload {
	level: string;
	name: string;
	translations: Record<string, {name: string}>;
	parent?: string;
	approvers?: string[];
}

export interface IUseSalaryScaleUnitsReturn {
	salaryScaleLevels: ISalaryScaleLevel[];
	units: ISalaryScaleUnitsModel | undefined;
	selectedLevelIndex: number;
	isSubmitting: boolean;
	error: Errors | null;
	stepperSteps: {_id: string; label: string; subLabel: string}[];
	handleLevelSelect: (params: {stageId: string; index: number}) => void;
	onSubmit: (params: {
		formValue?: ISalaryScaleUnitFormValues;
		actionType: ActionsType;
		item?: ISalaryScaleUnit;
	}) => Promise<void>;
	unitsRequiredPermissions: {
		add: string[];
		deleteRestore: string[];
		edit: string[];
	};
	handleEditStructure: () => void;
	handleOpenCreateModal: () => void;
	handleOpenEditModal: (params: {item: ISalaryScaleUnit}) => void;
	isModalOpened: boolean;
	handleCloseModal: () => void;
	selectedUnit: ISalaryScaleUnit | null;
	selectedLevelId: string;
	isLoadingLevels: boolean;
	isLoadingUnits: boolean;
	revalidateDataURL: string[];
}

export interface ISalaryScaleUnitSubmitModalProps {
	opened: boolean;
	onClose: () => void;
	selectedUnit?: ISalaryScaleUnit | null;
	onSubmit: (data: ISalaryScaleUnitFormValues) => Promise<void>;
	isSubmitting: boolean;
	error: Errors | null;
	salaryScaleLevels: ISalaryScaleLevel[];
}

export interface IUseSalaryScaleUnitFormProps {
	selectedUnit?: ISalaryScaleUnit | null;
	opened?: boolean;
	salaryScaleLevels: ISalaryScaleLevel[];
}

export interface IUseSalaryScaleUnitFormReturn {
	methods: UseFormReturn<ISalaryScaleUnitFormValues>;
	inputSchemas: InputSchema[];
	title: string;
	submitLabel: string;
}

import {IElasticResponse, IKbListCardItem, InputSchema, IkbWorkflowStepItem} from '@bloovo/web-core/ui';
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
export interface ISalaryScaleUnitBase extends IKbListCardItem {
	_id: string;
	name: string;
	parent?: string;
	translations: {
		EN: {name: string};
		AR: {name: string};
	};
	deleted: boolean;
	created_at: string;
	created_by?: ICreatedBy;
	approvers?: IApprover[];
}
export interface ISalaryScaleUnit extends ISalaryScaleUnitBase {
	level?: string;
}

export interface IApprover {
	_id: string;
	full_name?: string;
	name?: string;
}

export interface ICreatedBy {
	_id: string;
	name: string;
	at: string;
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
	stepperSteps: IkbWorkflowStepItem[];
	isSubmitFormDisabled: boolean;
}

export interface ISalaryScaleLevelsListProps {
	fields: FieldArrayWithId<ISalaryScaleLevelFormValues, 'levels', 'id'>[];
}

// Salary Scale Units Interfaces
export interface ISalaryScaleUnitFormValues {
	level: string;
	translations: Record<string, {name: string}>;
	approvers?: string[];
	parent?: string;
	name: string;
}

export interface ISalaryScaleUnitSubmitPayload {
	level: string;
	name: string;
	translations: Record<string, {name: string}>;
	parent?: string | null;
	approvers?: string[];
}

export interface IUseSalaryScaleUnitsActionReturn {
	salaryScaleLevels: ISalaryScaleLevel[];
	isLoadingLevels: boolean;
	isSubmitting: boolean;
	error: Errors | null;
	onSubmit: (params: {
		formValue?: ISalaryScaleUnitFormValues;
		actionType: ActionsType;
		item?: ISalaryScaleUnit;
	}) => Promise<void>;
	revalidateDataURL: string[];
}
export interface IUseSalaryScaleUnitsReturn {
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
	units: ISalaryScaleUnitsModel | undefined;
	selectedLevelId: string;
	selectedLevelIndex: number;
	stepperSteps: IkbWorkflowStepItem[];
	handleLevelSelect: (params: {stageId: string; index: number}) => void;
	selectedLevel: string;
	selectedUnit: ISalaryScaleUnit | null;
	isLoadingUnits: boolean;
	revalidateUnitsData: () => Promise<void>;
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
	showParentUnitsList: () => void;
}

export interface ISalaryScaleDownloadImportReturn {
	downloadSalaryScaleTemplate: () => Promise<void>;
	startDownload: boolean;
	importHandler: (data: ISalaryScaleDownloadImportSchema) => Promise<void>;
	error: Error | null;
	isStartImport: boolean;
	openModal: () => void;
	isModalOpened: boolean;
	closeModal: () => void;
	resetErrors: () => void;
}

export interface IDownloadImportModalProps {
	isModalOpened: boolean;
	closeModal: () => void;
	importHandler: (data: ISalaryScaleDownloadImportSchema) => Promise<void>;
	isStartImport: boolean;
	error: Error | null;
	resetErrors: () => void;
}

export interface ISalaryScaleDownloadImportSchema {
	salaryScaleStructure: File;
}

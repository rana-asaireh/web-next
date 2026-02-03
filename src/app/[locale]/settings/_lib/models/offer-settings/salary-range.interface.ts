import {IKbTableBodyRow, IKbTableHead} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';
import {ActionsType} from '@users/_lib/models/users-group/users-group.types';
import {Errors} from '@bloovo/web-core/models';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';

export interface ISalaryRange {
	_id: string;
	units: ISalaryRangeUnit[];
	range_from: number;
	range_to: number;
	created_at?: string;
	updated_at?: string;
	salary_position: ISalaryPosition;
}
export interface ISalaryPosition {
	average: number | null;
	max: number | null;
	min: number | null;
	name: string;
}

export interface ISalaryRangeUnit {
	_id: string;
	name: string;
	level: ISalaryScaleLevel;
	translations?: {
		[key: string]: {
			name: string;
		};
	};
}

export interface ISalaryScaleLevel {
	_id: string;
	name: string;
	order: number;
	units: ISalaryRangeUnit[];
}

export interface ISalaryRangesList {
	docs: ISalaryRange[];
	page: number;
	totalDocs: number;
	limit: number;
	totalPages: number;
	hasNextPage: boolean;
	hasPrevPage: boolean;
	nextPage?: number;
	prevPage?: number;
	pages?: number;
}
export interface ISalaryRangesReturns {
	salaryRangesData?: ISalaryRangesList;
	salaryRangeTableHead: IKbTableHead;
	tableBody: IKbTableBodyRow;
	isLoading: boolean;
	selectedSalaryRange?: ISalaryRange;
	openAddModal: () => void;
	onCloseDeleteModal: () => void;
	isDeleteModalOpened: boolean;
	onCloseSubmitModal: () => void;
	isSubmitModalOpened: boolean;
	setSelectedSalaryRange: (salaryRange?: ISalaryRange) => void;
	onClosePositionModal: () => void;
	isPositionModalOpened: boolean;
}
export interface ISalaryRangeDeleteParams {
	isDeleteModalOpened: boolean;
	onCloseDeleteModal: () => void;
	selectedSalaryRange?: ISalaryRange;
}
export interface ISubmitSalaryRangeModalProps {
	selectedSalaryRange?: ISalaryRange;
	onCloseSubmitModal: () => void;
	isSubmitModalOpened: boolean;
}
export interface ISalaryPositionModalProps {
	isPositionModalOpened: boolean;
	onClosePositionModal: () => void;
	selectedSalaryRange?: ISalaryRange;
}
export interface ISalaryRangeActionsReturns {
	isSubmittingSalaryRange: boolean;
	onSubmit: ({formValue, actionType}: ISalarySubmitFormProps) => Promise<void>;
	error: Errors | null;
	resetErrors: () => void;
}
export interface ISalaryRangeActions {
	item: ISalaryRange;
	deleteSalaryRange: ({item}: {item: ISalaryRange}) => void;
	editSalaryRange: ({item}: {item: ISalaryRange}) => void;
	positionSalaryRange: ({item}: {item: ISalaryRange}) => void;
}
export interface ISalaryRangeCreateFormReturns {
	modalTitle: string;
	submitLabel: string;
	onSubmit: (data: FieldValues) => Promise<void>;
	isSubmittingSalaryRange: boolean;
	error: Errors | null;
	closeLabel: string;
	salaryScaleData?: IDependentDropdownsItem[];
}
export interface ISalarySubmitFormProps {
	formValue: FieldValues;
	actionType: ActionsType | 'createPosition';
}
export interface IUseSalaryPositionFormProps {
	title: string;
	submitLabel: string;
	onSubmit: (data: FieldValues) => Promise<void>;
	isSubmittingLoading: boolean;
	error: Errors | null;
	resetErrors: () => void;
}
export interface IUseSalaryRangeFormProps {
	selectedSalaryRange?: ISalaryRange;
	closeModal: () => void;
}

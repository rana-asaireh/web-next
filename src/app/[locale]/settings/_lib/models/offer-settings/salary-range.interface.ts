import {IKbTableBodyRow, IKbTableHead} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';
import {ActionsType} from '@users/_lib/models/users-group/users-group.types';

export interface ISalaryRange {
	_id: string;
	units: ISalaryRangeUnit[];
	range_from: number;
	range_to: number;
	created_at?: string;
	updated_at?: string;
	salary_position: {
		average: number;
		max: number;
		min: number;
		name: string;
	};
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

export interface ISalaryRangeQuery {
	page?: number;
	unit_name?: string;
	range_from?: number;
	range_to?: number;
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
	onCloseCreateModal: () => void;
	isCreateModalOpened: boolean;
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
	onCloseCreateModal: () => void;
	isCreateModalOpened: boolean;
}
export interface ISalaryPositionModalProps {
	isPositionModalOpened: boolean;
	onClosePositionModal: () => void;
	selectedSalaryRange?: ISalaryRange;
}
export interface ISalaryRangeActionsReturns {
	isSubmittingSalaryRange: boolean;
	onSubmit: ({
		formValue,
		actionType
	}: {
		formValue: FieldValues;
		actionType: ActionsType | 'create_position';
	}) => Promise<void>;
}

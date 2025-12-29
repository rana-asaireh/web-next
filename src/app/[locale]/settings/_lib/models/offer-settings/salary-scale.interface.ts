import {ITranslations} from '@bloovo/web-core/ui';
import {FieldArrayWithId, UseFieldArrayAppend, UseFieldArrayRemove} from 'react-hook-form';

export interface ISalaryScaleLevel {
	_id: string;
	name: string;
	order: number;
	deleted: boolean;
	units: ISalaryScaleUnit[];
}

export interface ISalaryScaleUnit {
	_id: string;
	name: string;
	parent?: string;
	level?: ISalaryScaleLevel;
	translations: ITranslations;
	deleted: boolean;
	created_at: string;
	created_by?: ICreatedBy;
}

export interface ICreatedBy {
	_id: string;
	name: string;
}

export interface ISalaryScaleUnitsModel {
	docs: ISalaryScaleUnit[];
	totalDocs: number;
	limit: number;
	totalPages: number;
	page: number;
	pagingCounter: number;
	hasPrevPage: boolean;
	hasNextPage: boolean;
	prevPage?: number | null;
	nextPage?: number | null;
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

export interface IUseSalaryScaleStructureReturn {
	salaryScaleLevels: ISalaryScaleLevel[];
	isLoading: boolean;
	isUpdating: boolean;
	error: Error | null;
	updateSalaryScaleLevels: (data: ISalaryScaleLevelFormValues) => Promise<void>;
}
export interface ISalaryScaleCounterProps {
	fields: FieldArrayWithId<ISalaryScaleLevelFormValues, 'levels', 'id'>[];
	append: UseFieldArrayAppend<ISalaryScaleLevelFormValues, 'levels'>;
	remove: UseFieldArrayRemove;
}
export interface ISalaryScaleStructureFormProps {
	isLoading: boolean;
	isUpdating: boolean;
	onSubmit: (data: ISalaryScaleLevelFormValues) => Promise<void>;
}
export interface ISalaryScaleLevelsListProps {
	fields: FieldArrayWithId<ISalaryScaleLevelFormValues, 'levels', 'id'>[];
}

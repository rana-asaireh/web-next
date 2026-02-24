import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';

export interface ICourse extends IKbListCardItem {
	_id: string;
	name: string;
	courseTitle: string;
	provider: string;
	cr_number: string;
	country: string;
	city: string;
	sector: string;
	category: string;
	level: string;
	duration: string;
	language: string;
	applicantsCount?: number;
	canEdit?: boolean;
}

export interface ICourseListResponse extends IElasticResponse {
	docs: ICourse[];
}

export interface IUseCourseListReturn {
	data: ICourseListResponse | undefined;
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

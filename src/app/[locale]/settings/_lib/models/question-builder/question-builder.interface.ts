import {IKbListCardItem, InputSchema} from '@bloovo/web-core/ui';
import {Errors} from '@bloovo/web-core/models';
import {Control, FieldValues, UseFieldArrayRemove} from 'react-hook-form';
import {
	IInputBuilderData,
	IInputBuilderFormValidationsPayload
} from '../input-builder/input-builder.interface';

/**
 * Interface for the complete question builder form data
 */
export interface IQuestionBuilderFormData {
	name: string;
	questions: IInputBuilderData[];
}

/**
 * Interface for the question builder form hook return type
 */
export interface IUseQuestionBuilderFormReturn {
	addNewQuestion: () => void;
	handleSubmit: ({formValues}: {formValues: FieldValues}) => Promise<void>;
	removeForm: UseFieldArrayRemove;
	questionsFields: Array<{id: string}>;
	isLoading: boolean;
}

export interface IQuestionBuilderQuestionsSectionProps {
	addNewQuestion: () => void;
	removeForm: UseFieldArrayRemove;
	questionsFields: Array<{id: string}>;
	control: Control<IQuestionBuilderFormData>;
}

/**
 * Interface for props passed to QuestionBuilderInputBuilderSection
 */
export interface IQuestionBuilderInputBuilderSectionProps {
	removeForm: () => void;
	showRemoveButton: boolean;
	questionBuilderIndex: number;
	fieldNamePrefix?: string;
}

export interface ICreatedBy {
	_id: string;
	first_name: string;
	middle_name: string;
	last_name: string;
	full_name: string;
	type: string;
	at: string; // ISO date string
}

export interface IUpdatedBy {
	at: string; // ISO date string
}

export interface IQuestionBuilder {
	created_by: ICreatedBy;
	updated_by: IUpdatedBy;
	_id: string;
	name: string;
	questions: IInputBuilderData[];
	deleted: boolean;
	created_at: string; // ISO date string
	updated_at: string; // ISO date string
}

export interface IInputBuilderChoicesListProps {
	fields: Record<'id', string>[];
	prefixedFieldName: string;
	choiceOptionLabelSchema: InputSchema;
	choiceOptionWithCommentSchema: InputSchema;
	remove: (index: number) => void;
}

export interface IInputBuilderChoicesItemProps {
	field: {
		id: string;
		option?: string;
		with_comment?: boolean;
	};
	fieldPrefix: string;
	choiceOptionLabelSchema: InputSchema;
	choiceOptionWithCommentSchema: InputSchema;
	showRemoveButton: boolean;
	onRemove: () => void;
}

export interface IInputBuilderFormQuestionsPayLoad extends IInputBuilderData {
	validations: IInputBuilderFormValidationsPayload;
}

export interface IQuestionBuilderFormPayload {
	name: string;
	questions: IInputBuilderFormQuestionsPayLoad[];
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface IQuestionBuilderFormFormattedPayload
	extends Pick<IQuestionBuilder, 'name' | 'questions'> {}

export interface IQuestionBuilderCounterSectionProps {
	value: number;
	addNewQuestion: () => void;
	removeForm: UseFieldArrayRemove;
}

export interface IQuestionBuilderListQuestionCardProps {
	questionBuilderData: IQuestionBuilder;
}

/**
 * Interface for paginated question builder list response
 */
export interface IQuestionBuilderList {
	docs: IQuestionBuilder[];
	page: number;
	totalPages: number;
	totalDocs: number;
	limit: number;
	hasNextPage: boolean;
	hasPrevPage: boolean;
}

/**
 * Interface for question builder list hook return type
 */
export interface IUseQuestionBuilderList {
	questionBuilderListData?: IQuestionBuilderList;
	isLoadingQuestionBuilderList: boolean;
	questionBuilderListError: Errors | null;
}

/**
 * Interface for question builder actions hook return type
 */
export interface IUseQuestionBuilderActions {
	onClickEdit: ({id}: {id: string}) => void;
	onClickDelete: ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
	onClickCreateButton: () => void;
	isLoading: boolean;
}

export interface IQuestionBuilderHeaderButtonsProps {
	onClickCreateButton: () => void;
}

export interface IQuestionBuilderDeleteInputBuilderModalProps {
	opened: boolean;
	onClose: () => void;
	onSubmit: () => void;
}

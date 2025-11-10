import {InputSchema} from '@bloovo/web-core/ui';
import {Control, FieldValues} from 'react-hook-form';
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
	onIncrement: ({incrementHandler}: {incrementHandler: () => void}) => void;
	onDecrement: ({
		value,
		decrementHandler
	}: {
		value: number;
		decrementHandler: () => void;
	}) => void;
	handleSubmit: ({formValues}: {formValues: FieldValues}) => Promise<void>;
	questionsFields: Array<{id: string}>;
	initialQuestionsCount: number;
	isLoading: boolean;
}

export interface IQuestionBuilderQuestionsSectionProps {
	onIncrement: ({incrementHandler}: {incrementHandler: () => void}) => void;
	onDecrement: ({
		value,
		decrementHandler
	}: {
		value: number;
		decrementHandler: () => void;
	}) => void;
	questionsFields: Array<{id: string}>;
	initialQuestionsCount: number;
	control: Control<IQuestionBuilderFormData>;
}

/**
 * Interface for props passed to QuestionBuilderInputBuilderSection
 */
export interface IQuestionBuilderInputBuilderSectionProps {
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
	initialCount: number;
	onIncrement: ({
		value,
		incrementHandler
	}: {
		value: number;
		incrementHandler: () => void;
	}) => void;
	onDecrement: ({
		value,
		decrementHandler
	}: {
		value: number;
		decrementHandler: () => void;
	}) => void;
}

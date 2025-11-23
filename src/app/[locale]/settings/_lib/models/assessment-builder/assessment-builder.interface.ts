import {IKbListCardItem, IElasticResponse} from '@bloovo/web-core/ui';
import {
	Control,
	FieldValues,
	UseFieldArrayRemove,
	FieldArrayWithId
} from 'react-hook-form';
import {ReactNode} from 'react';
import {InputSchema} from '@bloovo/web-core/ui';

export interface IAssessmentQuestion {
	_id?: string;
	title?: string;
	type?: string;
	time?: number;
	weight?: number;
	config?: {
		skip_question: boolean;
		back_question: boolean;
	};
	options?: IAssessmentAnswer[];
	input_definition?: {
		type?: string;
		options?: IAssessmentAnswer[];
	};
	start_at?: Date;
}

// API structure - what comes from/goes to the backend
export interface IAssessmentAnswer {
	_id?: string;
	value: string;
	is_correct_answer: boolean;
}

// Form structure - what react-hook-form uses internally
export interface IAssessmentFormAnswer {
	_id?: string;
	option: string;
	with_checkbox: boolean;
}

export interface IAssessmentFormQuestion {
	_id?: string;
	title?: string;
	type?: string;
	time?: number;
	weight?: number;
	config?: {
		skip_question: boolean;
		back_question: boolean;
	};
	input_definition?: {
		type?: string;
		options?: IAssessmentFormAnswer[];
	};
	start_at?: Date;
}

export interface IAssessment extends IKbListCardItem {
	_id: string;
	name: string;
	time?: number;
	score?: number;
	pass_score?: number;
	description?: string;
	questions: IAssessmentQuestion[];
	deleted?: boolean;
	created_at?: string;
	created_by?: {
		at: string;
		first: string;
	};
	answer?: string;
}

export interface IAssessmentList extends IElasticResponse {
	docs: IAssessment[];
}

export interface IAssessmentFormData {
	name?: string;
	time?: number;
	score?: number;
	pass_score?: number;
	description?: string;
	questions?: IAssessmentFormQuestion[];
	input_definition?: IAssessmentFormPayload;
}

export interface IAssessmentFormPayload {
	name?: string;
	time?: number;
	score?: number;
	pass_score?: number;
	description?: string;
	questions: IAssessmentFormQuestion[];
}

export interface IUseAssessmentBuilderActionsReturn {
	assessmentBuilderActions: (args: {id?: string}) => {
		create: (payload: FieldValues) => Promise<void>;
		update: (payload: FieldValues) => Promise<void>;
		delete: (payload: FieldValues) => Promise<void>;
		restore: (payload: FieldValues) => Promise<void>;
	};
	onClickEditButton: (args: {item: IKbListCardItem}) => void;
	onClickDeleteButton: (args: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
	onClickCreateButton: () => void;
	isLoading: boolean;
}

export interface IUseAssessmentBuilderFormReturn {
	questionsFields: FieldArrayWithId<IAssessmentFormData, 'questions', 'id'>[];
	addNewQuestion: () => void;
	removeForm: UseFieldArrayRemove;
	isLoading: boolean;
	handleSubmit: (args: {formValues: IAssessmentFormPayload}) => Promise<void>;
}

export interface IAssessmentBuilderQuestionsSectionProps {
	questionsFields: FieldArrayWithId<IAssessmentFormData, 'questions', 'id'>[];
	addNewQuestion: () => void;
	removeForm: UseFieldArrayRemove;
	control: Control<IAssessmentFormData>;
}

export interface IAssessmentBuilderInputBuilderSectionProps {
	assessmentBuilderIndex: number;
	fieldNamePrefix?: string;
	showRemoveButton: boolean;
	removeForm: () => void;
}

export interface IAssessmentBuilderCounterSectionProps {
	value: number;
	addNewQuestion: () => void;
	removeForm: UseFieldArrayRemove;
}

export interface IAssessmentBuilderDeleteInputBuilderModalProps {
	opened: boolean;
	onClose: () => void;
	onSubmit: () => void;
}

export interface IAssessmentBuilderSingleChoiceItemProps {
	field: {
		id: string;
		option?: string;
		with_checkbox?: boolean;
	};
	fieldPrefix: string;
	showRemoveButton: boolean;
	onRemove: () => void;
	fieldIndex: number;
}

export interface IAssessmentBuilderSingleChoiceListProps {
	fields: Record<'id', string>[];
	prefixedFieldName: string;
	remove: (index: number) => void;
}

export interface IAssessmentBuilderBaseComponentProps {
	children?: ReactNode;
	fieldNamePrefix?: string;
}

export interface IUseAssessmentBuilderSingleChoiceItemProps {
	fieldPrefix: string;
	fieldIndex: number;
}

export interface IUseAssessmentBuilderSingleChoiceItemReturn {
	choiceOptionLabelSchema: InputSchema;
	choiceOptionWithCheckBoxSchema: InputSchema;
	optionInputName: string;
	isCorrectAnswerInputName: string;
}

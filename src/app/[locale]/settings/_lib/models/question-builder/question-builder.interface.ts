import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {Control} from 'react-hook-form';

/**
 * Interface for validation options within a question
 */
export interface IQuestionValidations {
	exists?: boolean; // Required field
	isEmail?: boolean; // Email validation
	isFloat?: boolean; // Number validation
	isUnique?: boolean; // Unique validation
	pattern?: string; // Regex pattern
	min?: number; // Minimum length/value
	max?: number; // Maximum length/value
}

/**
 * Interface for choice options in single/multiple choice questions
 */
export interface IChoiceOption {
	option: string;
	with_comment: boolean;
}

/**
 * Interface representing a single question in the question builder
 */
export interface IQuestionData {
	type: InputBuilderTypes;
	label: string;
	placeholder?: string;
	validations: IQuestionValidations;
	options?: IChoiceOption[]; // For single/multiple choice questions
	vertical?: boolean; // Layout option for choices
}

/**
 * Interface for the complete question builder form data
 */
export interface IQuestionBuilderFormData {
	name: string;
	questions: IQuestionData[];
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
	createNewQuestion: ({
		formValues
	}: {
		formValues: IQuestionBuilderFormData;
	}) => Promise<void>;
	questionsFields: Array<{id: string}>;
	initialQuestionsCount: number;
	loading: boolean;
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

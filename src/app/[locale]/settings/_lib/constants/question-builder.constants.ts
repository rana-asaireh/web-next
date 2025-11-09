import {IQuestionData} from '@settings/_lib/models/question-builder/question-builder.interface';
import {InputBuilderTypes} from './input-builder/input-builder.constants';

export const DEFAULT_QUESTION: IQuestionData = {
	type: InputBuilderTypes.TEXT_INPUT,
	label: '',
	placeholder: '',
	validations: {
		exists: false
	}
};

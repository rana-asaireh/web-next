import {useCallback} from 'react';
import {useFieldArray, useFormContext} from 'react-hook-form';
import {
	IQuestionBuilderFormData,
	IUseQuestionBuilderFormReturn
} from '@settings/_lib/models/question-builder/question-builder.interface';
import {DEFAULT_QUESTION} from '@settings/_lib/constants/question-builder.constants';

/**
 * useQuestionBuilderForm
 * Custom hook for managing question builder form logic with dynamic field arrays.
 */
export const useQuestionBuilderForm = (): IUseQuestionBuilderFormReturn => {
	const {control, setValue} = useFormContext<IQuestionBuilderFormData>();

	const {fields, append, remove} = useFieldArray({
		control,
		name: 'questions'
	});

	// Handle form submission
	const handleSubmit = useCallback((data: IQuestionBuilderFormData) => {
		// TODO: Implement actual form submission logic here
		alert(`Submit ${JSON.stringify(data, null, 2)}`);
	}, []);

	// Handle incrementing questions count
	const onIncrement = ({
		incrementHandler
	}: {
		incrementHandler: () => void;
	}) => {
		append(DEFAULT_QUESTION);
		setTimeout(() => {
			setValue(`questions.${fields.length}`, DEFAULT_QUESTION);
		}, 0);

		// Call the counter's increment handler
		incrementHandler();
	};

	// Handle decrementing questions count
	const onDecrement = useCallback(
		({decrementHandler}: {decrementHandler: () => void}) => {
			// Only remove if there's more than one question
			if (fields.length > 1) {
				remove(fields.length - 1);
			}

			// Call the counter's decrement handler
			decrementHandler();
		},
		[remove, fields.length]
	);

	return {
		handleSubmit,
		onIncrement,
		onDecrement,
		questionsFields: fields,
		questionsCount: fields.length
	};
};

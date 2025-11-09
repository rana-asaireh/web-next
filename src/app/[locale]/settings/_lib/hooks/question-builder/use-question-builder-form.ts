import {useMemo} from 'react';
import {Control, useFieldArray} from 'react-hook-form';
import {useDebouncedCallback} from '@mantine/hooks';
import {
	IQuestionBuilderFormData,
	IUseQuestionBuilderFormReturn
} from '@settings/_lib/models/question-builder/question-builder.interface';
import {DEFAULT_QUESTION} from '@settings/_lib/constants/question-builder.constants';
import {DEBOUNCE_TIME_VALUE} from '@bloovo/web-core/constants';

/**
 * useQuestionBuilderForm
 * Custom hook for managing question builder form logic with dynamic field arrays.
 */
export const useQuestionBuilderForm = ({
	control
}: {
	control: Control<IQuestionBuilderFormData>;
}): IUseQuestionBuilderFormReturn => {
	const {fields, append, remove} = useFieldArray({
		control,
		name: 'questions'
	});

	// Handle incrementing questions count
	const onIncrement = useDebouncedCallback(
		({incrementHandler}: {incrementHandler: () => void}) => {
			append(DEFAULT_QUESTION);
			incrementHandler();
		},
		DEBOUNCE_TIME_VALUE
	);

	// Handle decrementing questions count
	const onDecrement = useDebouncedCallback(
		({
			value,
			decrementHandler
		}: {
			value: number;
			decrementHandler: () => void;
		}) => {
			// Only remove if there's more than one question
			if (value) {
				remove(value);
				decrementHandler();
			}
		},
		DEBOUNCE_TIME_VALUE
	);

	// we only need initialQuestionsCount one time here
	// to avoid re-render for counter section component
	const initialQuestionsCount = useMemo(() => fields.length, []);

	return {
		onIncrement,
		onDecrement,
		questionsFields: fields,
		initialQuestionsCount
	};
};

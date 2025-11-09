import {useMemo, useState} from 'react';
import {Control, useFieldArray} from 'react-hook-form';
import {useDebouncedCallback} from '@mantine/hooks';
import {
	IQuestionBuilderFormData,
	IUseQuestionBuilderFormReturn
} from '@settings/_lib/models/question-builder/question-builder.interface';
import {DEFAULT_QUESTION} from '@settings/_lib/constants/question-builder.constants';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {QUESTION_BUILDER_API} from '@settings/_lib/constants/api';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {useTranslations} from 'next-intl';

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
	const [loading, setLoading] = useState(false);
	const t = useTranslations('question_builder');

	const {setErrors} = useError();
	// Handle incrementing questions count
	const onIncrement = useDebouncedCallback(
		({incrementHandler}: {incrementHandler: () => void}) => {
			append(DEFAULT_QUESTION);
			incrementHandler();
		},
		250
	);

	const createNewQuestion = async ({
		formValues
	}: {
		formValues: IQuestionBuilderFormData;
	}) => {
		try {
			setLoading(true);
			await kbFetch(QUESTION_BUILDER_API.CREATE, {
				method: 'POST',
				body: JSON.stringify(formValues)
			});

			//TODO: Do revalidation for the list and then Redirect to question list
			showSuccessToast({
				message: t('questionnaire_added_successfully')
			});
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setLoading(false);
		}
	};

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
		250
	);

	// we only need initialQuestionsCount one time here
	// to avoid re-render for counter section component
	const initialQuestionsCount = useMemo(() => fields.length, []);

	return {
		onIncrement,
		onDecrement,
		questionsFields: fields,
		initialQuestionsCount,
		loading,
		createNewQuestion
	};
};

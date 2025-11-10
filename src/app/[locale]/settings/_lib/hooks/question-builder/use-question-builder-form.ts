import {useMemo, useState} from 'react';
import {FieldValues, useFieldArray, UseFormReturn} from 'react-hook-form';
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
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {useRouter} from 'next/navigation';

/**
 * useQuestionBuilderForm
 * Custom hook for managing question builder form logic with dynamic field arrays.
 */
export const useQuestionBuilderForm = ({
	methods,
	questionsGroupId = ''
}: {
	methods: UseFormReturn<IQuestionBuilderFormData>;
	questionsGroupId?: string;
}): IUseQuestionBuilderFormReturn => {
	const {fields, append, remove} = useFieldArray({
		control: methods?.control,
		name: 'questions'
	});
	const [isLoading, setIsLoading] = useState(false);
	const t = useTranslations('question_builder');
	const {setErrors} = useError();
	const router = useRouter();

	// Handle incrementing questions count
	const onIncrement = useDebouncedCallback(
		({incrementHandler}: {incrementHandler: () => void}) => {
			append(DEFAULT_QUESTION);
			incrementHandler();
		},
		200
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
				//TODO show modal
				remove(value);
				decrementHandler();
			}
		},
		200
	);

	const handleSubmit = async ({formValues}: {formValues: FieldValues}) => {
		try {
			setIsLoading(true);
			const isUpdate = !!questionsGroupId;
			const endpoint = isUpdate
				? QUESTION_BUILDER_API.UPDATE(questionsGroupId)
				: QUESTION_BUILDER_API.CREATE;
			const method = isUpdate ? 'PUT' : 'POST';
			const successMessageKey = isUpdate
				? 'questionnaire_updated_successfully'
				: 'questionnaire_added_successfully';

			await kbFetch(endpoint, {
				method,
				payload: formValues
			});

			//TODO: Do revalidation for the list and then Redirect to question list
			//TODO: will be changed when refactor list page
			handleRouting({
				targetUrl: '/admin/job-question-builder',
				router,
				withLocale: false
			});
			showSuccessToast({
				message: t(successMessageKey)
			});
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsLoading(false);
		}
	};

	// we only need initialQuestionsCount one time here
	// to avoid re-render for counter section component
	const initialQuestionsCount = useMemo(() => fields.length, []);

	return {
		onIncrement,
		onDecrement,
		questionsFields: fields,
		initialQuestionsCount,
		isLoading,
		handleSubmit
	};
};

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
import {QUESTION_BUILDER_ROUTES} from '../../constants/routes.constants';
import {revalidateByBaseApiKeys} from '@/app/[locale]/(core-adapter)/_lib/utils/swr';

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

	const questionBuilderActions = ({
		questionsGroupId
	}: {
		questionsGroupId?: string;
	}) => {
		return {
			create: async ({...payload}: FieldValues) => {
				await kbFetch(QUESTION_BUILDER_API.CREATE, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: FieldValues) => {
				await kbFetch(QUESTION_BUILDER_API.UPDATE(questionsGroupId!), {
					method: 'PUT',
					payload
				});
			}
		};
	};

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
		setIsLoading(true);
		const isUpdateMode = !!questionsGroupId;
		try {
			const actions = questionBuilderActions({questionsGroupId});
			const actionType = isUpdateMode ? 'update' : 'create';
			await actions[actionType](formValues);

			const successMessageKey = isUpdateMode
				? 'questionnaire_updated_successfully'
				: 'questionnaire_added_successfully';
			await revalidateByBaseApiKeys({
				keysToRevalidate: [QUESTION_BUILDER_API.LIST],
				revalidate: true
			});
			handleRouting({
				targetUrl: QUESTION_BUILDER_ROUTES.QUESTION_BUILDER_LIST,
				router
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

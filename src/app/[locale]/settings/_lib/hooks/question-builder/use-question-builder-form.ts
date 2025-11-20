import {useState} from 'react';
import {FieldValues, useFieldArray, UseFormReturn} from 'react-hook-form';
import {useDebouncedCallback} from '@mantine/hooks';
import {
	IQuestionBuilderFormData,
	IUseQuestionBuilderFormReturn
} from '@settings/_lib/models/question-builder/question-builder.interface';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {QUESTION_BUILDER_API} from '@settings/_lib/constants/api';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {useTranslations} from 'next-intl';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {useRouter} from 'next/navigation';
import {QUESTION_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';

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
	const addNewQuestion = useDebouncedCallback(() => {
		append({type: InputBuilderTypes.TEXT_INPUT} as IInputBuilderData);
	}, 200);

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

	return {
		addNewQuestion,
		questionsFields: fields,
		isLoading,
		handleSubmit,
		removeForm: remove
	};
};

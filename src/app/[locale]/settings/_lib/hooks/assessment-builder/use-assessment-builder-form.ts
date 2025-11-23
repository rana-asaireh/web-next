import {useState} from 'react';
import {useFieldArray, UseFormReturn} from 'react-hook-form';
import {useDebouncedCallback} from '@mantine/hooks';
import {
	IAssessment,
	IAssessmentFormData,
	IAssessmentFormPayload,
	IUseAssessmentBuilderFormReturn
} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';
import {showSuccessToast} from '@bloovo/web-core/utils';
import {ASSESSMENT_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {useTranslations} from 'next-intl';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {useRouter} from 'next/navigation';
import {ASSESSMENT_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';
import {useAssessmentBuilderActions} from './use-assessment-builder-actions';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getAssessmentBuilderValidationsSchema} from '@settings/_lib/utils/assessment-builder/assessment-builder-schema';

/**
 * useAssessmentBuilderForm
 * Custom hook for managing assessment builder form logic with dynamic field arrays.
 */
export const useAssessmentBuilderForm = ({
	assessmentData
}: {
	assessmentData?: IAssessment;
}): IUseAssessmentBuilderFormReturn & {
	methods: UseFormReturn<IAssessmentFormData>;
} => {
	const t = useTranslations('assessment_builder');
	const {setErrors, resetErrors} = useError();
	const router = useRouter();
	const {assessmentBuilderActions} = useAssessmentBuilderActions();

	const defaultFormValues: IAssessmentFormData = assessmentData
		? assessmentData
		: {
			questions: [
				{
					input_definition: {
						type: InputBuilderTypes.SINGLE_CHOICES
					}
				}
			]
		};

	const methods = useZodForm<IAssessmentFormData>({
		inputSchema: getAssessmentBuilderValidationsSchema({t}),
		defaultValues: defaultFormValues,
		shouldUnregister: true
	});

	const {fields, append, remove} = useFieldArray({
		control: methods?.control,
		name: 'questions'
	});

	const [isLoading, setIsLoading] = useState(false);

	// Handle adding new question with assessment-specific default values
	const addNewQuestion = useDebouncedCallback(() => {
		append({
			input_definition: {
				type: InputBuilderTypes.SINGLE_CHOICES
			}
		});
	}, 200);

	const handleSubmit = async ({
		formValues
	}: {
		formValues: IAssessmentFormPayload;
	}) => {
		resetErrors();
		setIsLoading(true);
		const assessmentBuilderId = assessmentData?._id;
		const isUpdateMode = !!assessmentBuilderId;
		try {
			const actions = assessmentBuilderActions({id: assessmentBuilderId});
			const actionType = isUpdateMode ? 'update' : 'create';
			await actions[actionType](formValues);

			const successMessageKey = isUpdateMode
				? 'updated_successfully'
				: 'added_successfully';
			await revalidateByBaseApiKeys({
				keysToRevalidate: [ASSESSMENT_BUILDER_API_LINKS.GET_ALL],
				revalidate: true
			});
			handleRouting({
				targetUrl: ASSESSMENT_BUILDER_ROUTES.LIST,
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
		removeForm: remove,
		methods
	};
};

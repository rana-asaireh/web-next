import {Flex, Grid} from '@mantine/core';
import React from 'react';
import QuestionBuilderNameInputSection from '@settings/_lib/components/question-builder/question-builder-name-input-section';
import {FormProvider} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useTranslations} from 'next-intl';
import QuestionBuilderQuestionsSection from './question-builder-questions-section';
import {IQuestionBuilderFormData} from '@settings/_lib/models/question-builder/question-builder.interface';
import {KbButton} from '@bloovo/web-core/ui';
import {DEFAULT_QUESTION} from '@settings/_lib/constants/question-builder.constants';
import {useQuestionBuilderForm} from '@settings/_lib/hooks/question-builder/use-question-builder-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {getQuestionsBuilderValidationsSchema} from '@settings/_lib/utils/input-builder-schema';

const QuestionBuilderForm: React.FC<{editMode?: boolean}> = ({
	editMode = false
}) => {
	const t = useTranslations('question_builder');
	const methods = useZodForm<IQuestionBuilderFormData>({
		inputSchema: [...getQuestionsBuilderValidationsSchema()],
		defaultValues: {
			name: '',
			questions: [DEFAULT_QUESTION]
		},
		shouldUnregister: true
	});

	const {
		onIncrement,
		onDecrement,
		createNewQuestion,
		questionsFields,
		initialQuestionsCount,
		loading
	} = useQuestionBuilderForm({control: methods.control});

	const onSubmit = async (data: IQuestionBuilderFormData) => {
		await createNewQuestion({formValues: data});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<Grid>
					<Grid.Col
						span={{base: 12, md: 4}}
						h={{base: 'auto', md: '100vh'}}
					>
						<QuestionBuilderNameInputSection editMode={editMode} />
					</Grid.Col>
					<Grid.Col span={{base: 12, md: 8}}>
						<QuestionBuilderQuestionsSection
							control={methods.control}
							onIncrement={onIncrement}
							onDecrement={onDecrement}
							questionsFields={questionsFields}
							initialQuestionsCount={initialQuestionsCount}
						/>
						<Flex mt="md" justify="flex-end">
							<KbButton
								schema={{
									label: t('submit'),
									type: 'submit',
									fullWidth: false,
									loading
								}}
							/>
						</Flex>
					</Grid.Col>
				</Grid>
			</form>
		</FormProvider>
	);
};

export default QuestionBuilderForm;

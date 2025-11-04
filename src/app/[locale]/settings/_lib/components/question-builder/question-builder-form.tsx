import {Box, Grid, Stack, Title} from '@mantine/core';
import React from 'react';
import QuestionBuilderNameInputSection from '@settings/_lib/components/question-builder/question-builder-name-input-section';
import {FormProvider} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import QuestionBuilderInputBuilderSection from './question-builder-input-builder-section';
import {InputBuilderTypes} from '../../constants/input-builder/input-builder.constants';
import QuestionBuilderCounterSection from './question-builder-counter-section';
import {useTranslations} from 'next-intl';
import {useQuestionBuilderForm} from '../../hooks/question-builder/use-question-builder-form';
import QuestionBuilderQuestionsSection from './question-builder-questions-section';

const QuestionBuilderForm: React.FC<{editMode?: boolean}> = ({
	editMode = false
}) => {
	const t = useTranslations('question_builder');
	const {handleSubmit, onIncrement, onDecrement} = useQuestionBuilderForm();
	const methods = useZodForm({
		inputSchema: [],
		defaultValues: {
			type: InputBuilderTypes.TEXT_INPUT
		},
		shouldUnregister: true
	});
	return (
		<FormProvider {...methods}>
			<form>
				<Grid>
					<Grid.Col
						span={{base: 12, md: 4}}
						h={{base: 'auto', md: '100vh'}}
					>
						<QuestionBuilderNameInputSection editMode={editMode} />
					</Grid.Col>
					<Grid.Col span={{base: 12, md: 8}}>
						<QuestionBuilderQuestionsSection />
					</Grid.Col>
				</Grid>
			</form>
		</FormProvider>
	);
};

export default QuestionBuilderForm;

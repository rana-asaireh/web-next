import {Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React from 'react';
import QuestionBuilderCounterSection from './question-builder-counter-section';
import QuestionBuilderInputBuilderSection from './question-builder-input-builder-section';
import {useQuestionBuilderForm} from '@settings/_lib/hooks/question-builder/use-question-builder-form';

const QuestionBuilderQuestionsSection: React.FC = () => {
	const t = useTranslations();
	const {onIncrement, onDecrement, questionsFields, questionsCount} =
		useQuestionBuilderForm();

	return (
		<Stack>
			<Title order={6}>{t('questions')}</Title>
			<QuestionBuilderCounterSection
				initialCount={questionsCount}
				onDecrement={onDecrement}
				onIncrement={onIncrement}
			/>
			{questionsFields.map((field, index) => (
				<QuestionBuilderInputBuilderSection
					key={field.id}
					questionBuilderIndex={index}
					fieldNamePrefix={`questions.${index}`}
				/>
			))}
		</Stack>
	);
};

export default QuestionBuilderQuestionsSection;

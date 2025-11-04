import {Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React from 'react';
import QuestionBuilderCounterSection from './question-builder-counter-section';
import QuestionBuilderInputBuilderSection from './question-builder-input-builder-section';
import {useQuestionBuilderForm} from '../../hooks/question-builder/use-question-builder-form';

const QuestionBuilderQuestionsSection: React.FC = () => {
	const t = useTranslations();
	const {onIncrement, onDecrement} = useQuestionBuilderForm();
	return (
		<Stack>
			<Title order={6}>{t('questions')}</Title>
			<QuestionBuilderCounterSection
				initialCount={1}
				onDecrement={onDecrement}
				onIncrement={onIncrement}
			/>
			<QuestionBuilderInputBuilderSection questionBuilderIndex={0} />
		</Stack>
	);
};

export default QuestionBuilderQuestionsSection;

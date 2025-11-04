import {Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React from 'react';
import {
	getInputBuilderSchemaFormQuestionBuilder,
} from '@settings/_lib/utils/question-builder-schema';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import InputBuilderForm from '../input-builder/input-builder-form';

const QuestionBuilderInputBuilderSection: React.FC<{
	questionBuilderIndex: number;
}> = ({questionBuilderIndex}) => {
	const t = useTranslations();
	const inputBuilderSchema = getInputBuilderSchemaFormQuestionBuilder({t});
	return (
		<Stack>
			<Title order={6}>
				{t('question_builder.questions')} {questionBuilderIndex + 1}
			</Title>
			<KbListPrimaryCard>
				<InputBuilderForm inputBuilderSchema={inputBuilderSchema} />
			</KbListPrimaryCard>
		</Stack>
	);
};

export default QuestionBuilderInputBuilderSection;

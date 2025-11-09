import {Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import {getInputBuilderSchemaFormQuestionBuilder} from '@settings/_lib/utils/question-builder-schema';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import InputBuilderForm from '@settings/_lib/components/input-builder/input-builder-form';
import {IQuestionBuilderInputBuilderSectionProps} from '@settings/_lib/models/question-builder/question-builder.interface';

const QuestionBuilderInputBuilderSection: React.FC<
	IQuestionBuilderInputBuilderSectionProps
> = ({questionBuilderIndex, fieldNamePrefix = ''}) => {
	const t = useTranslations();
	const inputBuilderSchema = getInputBuilderSchemaFormQuestionBuilder({
		t,
		fieldNamePrefix
	});

	return (
		<Stack>
			<Title order={6}>
				{t('question_builder.questions')} {questionBuilderIndex + 1}
			</Title>
			<KbListPrimaryCard>
				<InputBuilderForm
					inputBuilderSchema={inputBuilderSchema}
					fieldNamePrefix={fieldNamePrefix}
				/>
			</KbListPrimaryCard>
		</Stack>
	);
};

export default memo(QuestionBuilderInputBuilderSection);

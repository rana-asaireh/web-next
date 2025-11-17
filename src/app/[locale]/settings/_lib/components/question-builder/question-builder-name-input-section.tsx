import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo, ReactNode} from 'react';
import {getQuestionBuilderNameInputSchema} from '@settings/_lib/utils/question-builder/question-builder-schema';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const QuestionBuilderNameInputSection = ({
	editMode = false
}: {
	editMode?: boolean;
}): ReactNode => {
	const t = useTranslations('question_builder');
	const title = editMode
		? t('edit_question_builder')
		: t('create_question_builder');
	const nameSchema = getQuestionBuilderNameInputSchema({t});

	return (
		<KbListPrimaryCard>
			<Stack>
				<Title order={6}>{title}</Title>
				<KbInputsRenderer inputSchema={nameSchema} />
			</Stack>
		</KbListPrimaryCard>
	);
};

export default memo(QuestionBuilderNameInputSection);

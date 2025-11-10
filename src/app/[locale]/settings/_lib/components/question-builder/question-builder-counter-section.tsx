import {KbCounter} from '@bloovo/web-core/ui';
import {Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import GradientBox from '@theme/_lib/components/gradient-box/gradient-box';
import {IQuestionBuilderCounterSectionProps} from '@settings/_lib/models/question-builder/question-builder.interface';

const QuestionBuilderCounterSection: React.FC<
	IQuestionBuilderCounterSectionProps
> = ({initialCount, onIncrement, onDecrement}) => {
	const t = useTranslations('question_builder');

	return (
		<KbListPrimaryCard>
			<GradientBox>
				<Stack gap="sm" maw="60%">
					<Title order={6}>{t('number_of_questions')}</Title>
					<KbCounter
						initialValue={initialCount}
						min={0}
						onIncrement={onIncrement}
						onDecrement={onDecrement}
					/>
				</Stack>
			</GradientBox>
		</KbListPrimaryCard>
	);
};

export default memo(QuestionBuilderCounterSection);

import {Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {IQuestionBuilderCounterSectionProps} from '@settings/_lib/models/question-builder/question-builder.interface';
import {KbCounterWithConfirmation} from '@core-adapter/_lib/components/kb-counter-with-confirmation/kb-counter-with-confirmation';
import {KbGradientCard} from '@bloovo/web-core/ui';

const QuestionBuilderCounterSection: React.FC<
	IQuestionBuilderCounterSectionProps
> = ({initialCount, onIncrement, onDecrement}) => {
	const t = useTranslations('question_builder');

	return (
		<KbListPrimaryCard>
			<KbGradientCard>
				<Stack gap="sm" maw="60%">
					<Title order={6}>{t('number_of_questions')}</Title>
					<KbCounterWithConfirmation
						initialValue={initialCount}
						min={1}
						decrementModalSchema={{
							title: t('decrement_title'),
							message: t('decrement_confirmation_message'),
							closeLabel: t('close')
						}}
						onIncrement={onIncrement}
						onDecrement={onDecrement}
					/>
				</Stack>
			</KbGradientCard>
		</KbListPrimaryCard>
	);
};

export default memo(QuestionBuilderCounterSection);

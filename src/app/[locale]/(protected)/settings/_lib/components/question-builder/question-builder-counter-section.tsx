import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {IQuestionBuilderCounterSectionProps} from '@settings/_lib/models/question-builder/question-builder.interface';
import {KbGradientCard} from '@bloovo/web-core/ui';
import KbCounter from '@core-adapter/_lib/components/kb-counter/kb-counter';
import {useDisclosure} from '@mantine/hooks';
import QuestionBuilderDeleteInputBuilderModal from './question-builder-delete-input-builder-modal';

const QuestionBuilderCounterSection: React.FC<IQuestionBuilderCounterSectionProps> = ({
	value,
	addNewQuestion,
	removeForm
}) => {
	const t = useTranslations('question_builder');
	const [opened, {open, close}] = useDisclosure(false);

	return (
		<KbListPrimaryCard>
			<KbGradientCard>
				<Stack gap="sm" maw="60%">
					<KbCounter
						label={t('number_of_questions')}
						value={value}
						onIncrement={addNewQuestion}
						onDecrement={open}
						min={1}
					/>
				</Stack>
				<QuestionBuilderDeleteInputBuilderModal
					opened={opened}
					onClose={close}
					onSubmit={() => {
						removeForm(value - 1);
						close();
					}}
				/>
			</KbGradientCard>
		</KbListPrimaryCard>
	);
};

export default memo(QuestionBuilderCounterSection);

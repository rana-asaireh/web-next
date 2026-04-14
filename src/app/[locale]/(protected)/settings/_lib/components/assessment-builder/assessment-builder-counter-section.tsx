import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {useDisclosure} from '@mantine/hooks';
import {IAssessmentBuilderCounterSectionProps} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';
import AssessmentBuilderDeleteInputBuilderModal from './assessment-builder-delete-input-builder-modal';
import {KbCounter, KbGradientCard} from '@bloovo/web-core/ui';

const AssessmentBuilderCounterSection: React.FC<IAssessmentBuilderCounterSectionProps> = ({
	value,
	addNewQuestion,
	removeForm
}) => {
	const t = useTranslations('assessment_builder');
	const [opened, {open, close}] = useDisclosure(false);

	return (
		<KbListPrimaryCard>
			<KbGradientCard>
				<Stack gap="sm" maw={{base: '100%', md: '60%'}}>
					<KbCounter
						label={t('number_of_questions')}
						value={value}
						onIncrement={addNewQuestion}
						onDecrement={open}
						min={1}
					/>
				</Stack>
				<AssessmentBuilderDeleteInputBuilderModal
					opened={opened}
					onClose={close}
					isLastQuestion
					onSubmit={() => {
						removeForm(value - 1);
						close();
					}}
				/>
			</KbGradientCard>
		</KbListPrimaryCard>
	);
};

export default memo(AssessmentBuilderCounterSection);

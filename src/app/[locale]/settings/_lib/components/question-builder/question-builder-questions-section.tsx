import {Box, Flex, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import {Controller} from 'react-hook-form';
import {IQuestionBuilderQuestionsSectionProps} from '@settings/_lib/models/question-builder/question-builder.interface';
import QuestionBuilderCounterSection from './question-builder-counter-section';
import QuestionBuilderInputBuilderSection from './question-builder-input-builder-section';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {KbBack} from '@/app/[locale]/(core-adapter)/_lib/components/kb-back/kb-back';

const QuestionBuilderQuestionsSection = ({
	onIncrement,
	onDecrement,
	questionsFields,
	initialQuestionsCount,
	control
}: IQuestionBuilderQuestionsSectionProps) => {
	const t = useTranslations('question_builder');

	return (
		<Stack>
			<Flex align="center" justify="space-between">
				<Title order={6}>{t('questions')}</Title>
				{/* TODO: TO BE CHANGE PATH  */}
				<Box visibleFrom="md">
					<KbBack route="/admin/job-question-builder/" />
				</Box>
			</Flex>
			<QuestionBuilderCounterSection
				initialCount={initialQuestionsCount}
				onDecrement={onDecrement}
				onIncrement={onIncrement}
			/>
			{questionsFields.map((field, index) => {
				const {id, ...restField} = field as IInputBuilderData & {
					id: string;
				};

				return (
					<Controller
						key={id}
						name={`questions.${index}`}
						control={control}
						defaultValue={restField}
						render={() => (
							<QuestionBuilderInputBuilderSection
								questionBuilderIndex={index}
								fieldNamePrefix={`questions.${index}`}
							/>
						)}
					/>
				);
			})}
		</Stack>
	);
};

export default memo(QuestionBuilderQuestionsSection);

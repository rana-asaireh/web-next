import {Box, Flex, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import {Controller} from 'react-hook-form';
import {IQuestionBuilderQuestionsSectionProps} from '@settings/_lib/models/question-builder/question-builder.interface';
import QuestionBuilderCounterSection from './question-builder-counter-section';
import QuestionBuilderInputBuilderSection from './question-builder-input-builder-section';
import {IInputBuilderData} from '@settings/_lib/models/input-builder/input-builder.interface';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';
import {QUESTION_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';

const QuestionBuilderQuestionsSection = ({
	onIncrement,
	removeForm,
	questionsFields,
	control,
	onDecrement
}: IQuestionBuilderQuestionsSectionProps) => {
	const t = useTranslations('question_builder');

	return (
		<Stack>
			<Flex align="center" justify="space-between">
				<Title c="black" order={5}>
					{t('questions')}
				</Title>
				<Box visibleFrom="md">
					<KbBack
						withLocale
						route={QUESTION_BUILDER_ROUTES.QUESTION_BUILDER_LIST}
					/>
				</Box>
			</Flex>
			<QuestionBuilderCounterSection
				value={questionsFields.length}
				onIncrement={onIncrement}
				onDecrement={onDecrement}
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
								removeForm={() => removeForm(index)}
								showRemoveButton={questionsFields.length > 1}
							/>
						)}
					/>
				);
			})}
		</Stack>
	);
};

export default memo(QuestionBuilderQuestionsSection);

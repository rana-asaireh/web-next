import {Box, InputError, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import {IAssessmentBuilderQuestionsSectionProps} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';
import {ASSESSMENT_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import AssessmentBuilderCounterSection from './assessment-builder-counter-section';
import AssessmentBuilderInputBuilderSection from './assessment-builder-input-builder-section';
import {Controller} from 'react-hook-form';

const AssessmentBuilderQuestionsSection: React.FC<
	IAssessmentBuilderQuestionsSectionProps
> = ({questionsFields, addNewQuestion, removeForm, control}) => {
	const t = useTranslations('assessment_builder');

	return (
		<Box>
			<Stack>
				<Box visibleFrom="md">
					<KbBackWithTitle
						withBack
						withLocale
						title={t('questions')}
						route={ASSESSMENT_BUILDER_ROUTES.LIST}
					/>
				</Box>
				<AssessmentBuilderCounterSection
					value={questionsFields?.length || 1}
					addNewQuestion={addNewQuestion}
					removeForm={removeForm}
				/>
				{questionsFields?.map((field, index) => {
					const {id, ...restField} = field;

					return (
						<Controller
							key={id}
							name={`questions.${index}`}
							control={control}
							defaultValue={restField}
							render={() => (
								<AssessmentBuilderInputBuilderSection
									assessmentBuilderIndex={index}
									fieldNamePrefix={`questions.${index}`}
									removeForm={() => removeForm(index)}
									showRemoveButton={
										questionsFields.length > 1
									}
								/>
							)}
						/>
					);
				})}
			</Stack>
			<InputError id="questions" mt="sm"></InputError>
		</Box>
	);
};

export default memo(AssessmentBuilderQuestionsSection);

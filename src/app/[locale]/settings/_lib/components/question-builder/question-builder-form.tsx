import {Flex, Grid} from '@mantine/core';
import React from 'react';
import QuestionBuilderNameInputSection from '@settings/_lib/components/question-builder/question-builder-name-input-section';
import {FormProvider} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useTranslations} from 'next-intl';
import QuestionBuilderQuestionsSection from './question-builder-questions-section';
import {IQuestionBuilderFormData} from '@settings/_lib/models/question-builder/question-builder.interface';
import {getNameInputSchema} from '@settings/_lib/utils/question-builder-schema';
import {KbButton} from '@bloovo/web-core/ui';
import {DEFAULT_QUESTION} from '@settings/_lib/constants/question-builder.constants';

const QuestionBuilderForm: React.FC<{editMode?: boolean}> = ({
	editMode = false
}) => {
	const t = useTranslations();

	// Create form schema for name validation only
	const nameSchema = getNameInputSchema({t});

	const methods = useZodForm<IQuestionBuilderFormData>({
		inputSchema: [nameSchema],
		defaultValues: {
			name: '',
			questions: [DEFAULT_QUESTION]
		},
		shouldUnregister: true
	});

	const onSubmit = (data: IQuestionBuilderFormData) => {
		alert(JSON.stringify(data, null, 2));
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit)}>
				<Grid>
					<Grid.Col
						span={{base: 12, md: 4}}
						h={{base: 'auto', md: '100vh'}}
					>
						<QuestionBuilderNameInputSection editMode={editMode} />
					</Grid.Col>
					<Grid.Col span={{base: 12, md: 8}}>
						<QuestionBuilderQuestionsSection />
						<Flex mt="md" justify="flex-end">
							<KbButton
								schema={{
									label: t('question_builder.submit'),
									type: 'submit',
									fullWidth: false
								}}
							/>
						</Flex>
					</Grid.Col>
				</Grid>
			</form>
		</FormProvider>
	);
};

export default QuestionBuilderForm;

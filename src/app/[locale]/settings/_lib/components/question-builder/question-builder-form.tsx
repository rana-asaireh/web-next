import {Box, Flex, Grid} from '@mantine/core';
import React from 'react';
import QuestionBuilderNameInputSection from '@settings/_lib/components/question-builder/question-builder-name-input-section';
import {FormProvider} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useTranslations} from 'next-intl';
import QuestionBuilderQuestionsSection from './question-builder-questions-section';
import {
	IQuestionBuilder,
	IQuestionBuilderFormData,
	IQuestionBuilderFormPayload
} from '@settings/_lib/models/question-builder/question-builder.interface';
import {KbButton} from '@bloovo/web-core/ui';
import {useQuestionBuilderForm} from '@settings/_lib/hooks/question-builder/use-question-builder-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {getQuestionsBuilderValidationsSchema} from '@settings/_lib/utils/question-builder/question-builder-schema';
import {DEFAULT_QUESTION} from '@settings/_lib/constants/question-builder.constants';
import {formatQuestionBuilderFormPayload} from '@settings/_lib/utils/question-builder/question-builder.util';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {QUESTIONS_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.questions-builder.permssions';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {QUESTION_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';

const QuestionBuilderForm: React.FC<{questionsData?: IQuestionBuilder}> = ({
	questionsData
}) => {
	const isEditMode = !!questionsData?._id;
	const t = useTranslations('question_builder');
	const {userFullData} = useCurrentUserContext();
	const methods = useZodForm<IQuestionBuilderFormData>({
		inputSchema: [...getQuestionsBuilderValidationsSchema()],
		defaultValues: questionsData
			? questionsData
			: {questions: [DEFAULT_QUESTION]}, // Use loaded data or default
		shouldUnregister: true
	});

	const {
		onIncrement,
		handleSubmit,
		removeForm,
		onDecrement,
		questionsFields,
		isLoading
	} = useQuestionBuilderForm({methods, questionsGroupId: questionsData?._id});

	const onSubmit = async (data: IQuestionBuilderFormPayload) => {
		const formattedData = formatQuestionBuilderFormPayload({data});
		await handleSubmit({formValues: {...formattedData}});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<Grid>
					<Grid.Col hiddenFrom="md" span={12}>
						<KbBackWithTitle
							withBack
							withLocale
							title=""
							route={
								QUESTION_BUILDER_ROUTES.QUESTION_BUILDER_LIST
							}
						/>
					</Grid.Col>
					<Grid.Col
						span={{base: 12, md: 4}}
						pos={{base: 'inherit', md: 'sticky'}}
						top="var(--app-shell-header-height)"
						h={{
							base: 'auto',
							md: 'calc(100vh - var(--app-shell-header-height) - var(--app-shell-header-offset))'
						}}
					>
						<QuestionBuilderNameInputSection
							editMode={isEditMode}
						/>
					</Grid.Col>
					<Grid.Col span={{base: 12, md: 8}}>
						<QuestionBuilderQuestionsSection
							control={methods.control}
							onIncrement={onIncrement}
							removeForm={removeForm}
							onDecrement={onDecrement}
							questionsFields={questionsFields}
						/>
						<Flex mt="md" justify="flex-end">
							<KbProtected
								{...(isEditMode
									? QUESTIONS_BUILDER_PERMISSIONS.canUpdateQuestionsBuilder(
										{user: userFullData!}
									)
									: QUESTIONS_BUILDER_PERMISSIONS.canCreateQuestionsBuilder(
										{user: userFullData!}
									))}
							>
								<Box w={{base: '100%', md: '20%'}}>
									<KbButton
										schema={{
											label: isEditMode
												? t('update')
												: t('submit'),
											type: 'submit',
											loading: isLoading
										}}
									/>
								</Box>
							</KbProtected>
						</Flex>
					</Grid.Col>
				</Grid>
			</form>
		</FormProvider>
	);
};

export default QuestionBuilderForm;

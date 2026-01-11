import React, {Fragment} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {IFeedBackFormProps} from '@settings/_lib/models/feedback-form.interface';
import {Box, Divider, Flex, SimpleGrid, Stack, Text, Title} from '@mantine/core';
import {KbInputsRenderer, KbListPrimaryCard} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {
	getCategoryCommentSchema,
	getCriteriaFreeTextTypeQuestionTextSchmema,
	getCriteriaOptions,
	getCriteriaYesNoQuestionOptions,
	getFeedbackFormGeneralCommentsSchema,
	getFeedbackFormRecommendationOptionsSchema
} from '@settings/_lib/utils/feedback-form.schema';
import {CRITERIA_QUESTION_TYPES} from '@settings/_lib/constants/feedback-form.constant';

export const FeedBackForm: React.FC<IFeedBackFormProps> = ({
	categories = [],
	markingCriteria = [],
	recommendationOptions = [],
	title = '',
	isPreviewMode = false
}) => {
	const t = useTranslations('survey_builder');
	const locale = useLocale();

	return (
		<KbListPrimaryCard
			schema={{
				p: 'md',
				shadow: 'none',
				withBorder: false,
				bdrs: 'lg',
				h: '100%'
			}}
		>
			<Stack>
				{/* rating scale header */}
				<Stack>
					<Title order={3} ta="center">
						{title}
					</Title>
					<SimpleGrid cols={{base: 12, md: markingCriteria.length}} spacing="sm">
						{markingCriteria?.map(({name}, index) => (
							<Text key={`rating-scale-${index}`} c="white" ta="center" p="sm" bdrs="md" bg="primary">
								{name}
							</Text>
						))}
					</SimpleGrid>
				</Stack>
				{/* categories */}
				{categories.map((category, categoryIndex) => (
					<Box key={category._id} mt="md">
						<Text fw={600} fz="h4" mb="sm">
							{getFieldTranslation({
								field: category,
								locale
							})}
						</Text>
						<Stack gap="md">
							{/* category criteria */}
							{category.criteria?.map(({display_name, type}, index) => {
								const options =
									type == CRITERIA_QUESTION_TYPES.YES_OR_NO_QUESTION
										? getCriteriaYesNoQuestionOptions({t})
										: markingCriteria.map(({name, value}, index) => ({
											label: name,
											value: value!,
											id: `${value!}-${index}`
										}));

								return (
									<Fragment key={`criteria-${index}`}>
										{type === CRITERIA_QUESTION_TYPES.FREE_QUESTION && (
											<Flex align="baseline">
												<Text fz="h5" fw={500}>
													{t('question_number', {number: index + 1})}-
												</Text>
												<Box flex={2}>
													<KbInputsRenderer
														inputSchema={getCriteriaFreeTextTypeQuestionTextSchmema({
															categoryIndex,
															criteriaIndex: index,
															disabled: isPreviewMode
														})}
													/>
												</Box>
											</Flex>
										)}
										<KbInputsRenderer
											inputSchema={getCriteriaOptions({
												label: display_name,
												categoryIndex: categoryIndex,
												criteriaIndex: index,
												disabled: isPreviewMode,
												options
											})}
										/>
									</Fragment>
								);
							})}
							{/* category comment */}
							<KbInputsRenderer
								inputSchema={getCategoryCommentSchema({
									categoryIndex,
									disabled: isPreviewMode,
									t
								})}
							/>
							<Divider mt="sm" />
						</Stack>
					</Box>
				))}
				{/* general comments */}
				<KbInputsRenderer inputSchema={getFeedbackFormGeneralCommentsSchema({t, disabled: isPreviewMode})} />
				{/* recommendation options */}
				{recommendationOptions.length > 0 && (
					<KbInputsRenderer
						inputSchema={getFeedbackFormRecommendationOptionsSchema({
							t,
							options: recommendationOptions.map(({name}, index) => ({
								label: name,
								value: name,
								id: `${name}-${index}`
							})),
							disabled: isPreviewMode
						})}
					/>
				)}
			</Stack>
		</KbListPrimaryCard>
	);
};

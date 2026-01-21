import React from 'react';
import {useTranslations} from 'next-intl';
import {SimpleGrid, Stack, Text, Title} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {IFeedBackFormProps} from '@settings/_lib/models/feedback-form.interface';
import {FeedbackFormCategories} from './feedback-form-categories';
import {FeedbackFormRecommendationOptions} from './feedback-form-recommendation-options';
import {InterviewerInformation} from '@settings/_lib/components/feedback-form/interviewer-information';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {getFeedbackFormGeneralCommentsSchema} from '../../utils/feedback-form.schema';

export const FeedBackForm: React.FC<IFeedBackFormProps> = ({
	categories = [],
	markingCriteria = [],
	recommendationOptions = [],
	title = '',
	isPreviewMode = false,
	canShowScore = false,
	isInterviwerInformationShown = false
}) => {
	const t = useTranslations('survey_builder');

	return (
		<Stack>
			{/* Rating scale header */}
			<Stack>
				<Title order={3} ta="center">
					{title}
				</Title>
				<SimpleGrid className="print-grid" cols={{base: 12, md: markingCriteria.length}} spacing="sm">
					{markingCriteria.map(({name}, index) => (
						<Text key={`rating-scale-${index}`} c="white" ta="center" p="sm" bdrs="md" bg="primary">
							{name}
						</Text>
					))}
				</SimpleGrid>
			</Stack>

			{/* Categories */}
			<FeedbackFormCategories
				categories={categories}
				markingCriteria={markingCriteria}
				isPreviewMode={isPreviewMode}
				canShowScore={canShowScore}
			/>

			{/* General comments */}
			<KbInputsRenderer inputSchema={getFeedbackFormGeneralCommentsSchema({t, disabled: isPreviewMode})} />

			{/* Recommendation options */}
			<FeedbackFormRecommendationOptions
				recommendationOptions={recommendationOptions}
				isPreviewMode={isPreviewMode}
			/>

			{/* Interviewer information */}
			<KbProtected isVisible={isInterviwerInformationShown}>
				<InterviewerInformation isPreviewMode={isPreviewMode} />
			</KbProtected>
		</Stack>
	);
};

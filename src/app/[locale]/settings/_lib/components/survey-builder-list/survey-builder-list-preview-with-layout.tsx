import React from 'react';
import {Box, Stack} from '@mantine/core';
import {ISurveyBuilderListPreviewWithLayoutProps} from '@settings/_lib/models/survey-builder-list.interface';
import {useSurveyBuilderListPreviewWithLayout} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-preview-with-layout';
import {SurveyBuilderListPreview} from './survey-builder-list-preview';

/**
 * Renders survey preview within a layout template.
 * Replaces template variables and embeds the survey form where ${content} is.
 *
 * Template Variables:
 * - ${content} - Where the survey form is rendered
 * - ${company_name} - Company name from website settings
 * - ${logo} - Logo image element
 *
 * @see Angular: survey-layout-preview.component.ts
 */
export const SurveyBuilderListPreviewWithLayout: React.FC<
	ISurveyBuilderListPreviewWithLayoutProps
> = ({
	layoutContent,
	categories,
	markingCriteria,
	recommendationOptions,
	surveyName
}) => {
	const {layoutHeader, layoutFooter} = useSurveyBuilderListPreviewWithLayout({
		layoutContent
	});

	return (
		<Stack gap="md" id="survey-preview-content">
			{/* Layout header - content before survey form */}
			{layoutHeader && (
				<Box dangerouslySetInnerHTML={{__html: layoutHeader}} />
			)}

			{/* Survey Form */}
			<SurveyBuilderListPreview
				categories={categories}
				markingCriteria={markingCriteria}
				recommendationOptions={recommendationOptions}
				surveyName={surveyName}
			/>

			{/* Layout footer - content after survey form */}
			{layoutFooter && (
				<Box dangerouslySetInnerHTML={{__html: layoutFooter}} />
			)}
		</Stack>
	);
};

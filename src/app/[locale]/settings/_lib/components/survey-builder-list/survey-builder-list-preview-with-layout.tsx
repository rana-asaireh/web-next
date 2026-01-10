import React from 'react';
import {Box} from '@mantine/core';
import {KbDynamicHtml} from '@bloovo/web-core/ui';
import {ISurveyBuilderListPreviewWithLayoutProps} from '@settings/_lib/models/survey-builder.interface';
import {SurveyBuilderListPreview} from './survey-builder-list-preview';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';

/**
 * Renders survey preview within a layout template.
 * Uses KbDynamicHtml to replace template variables and inject the survey form as React component.
 *
 * Template Variables:
 * - ${content} - Where the survey form is rendered (React component injection)
 * - ${company_name} - Company name from website settings
 * - ${logo} - Logo image element
 *
 * @see Angular: survey-layout-preview.component.ts
 */
export const SurveyBuilderListPreviewWithLayout: React.FC<ISurveyBuilderListPreviewWithLayoutProps> = ({
	layoutContent,
	categories,
	markingCriteria,
	recommendationOptions,
	surveyName,
	contentRef
}) => {
	const {settings} = useWebsiteSettings();
	const templateVariables = {
		company_name: settings?.company_name || '',
		logo: <KbLogo />
	};

	return (
		<Box ref={contentRef}>
			<KbDynamicHtml
				template={layoutContent}
				variables={{
					...templateVariables,
					content: (
						<SurveyBuilderListPreview
							categories={categories}
							markingCriteria={markingCriteria}
							recommendationOptions={recommendationOptions}
							surveyName={surveyName}
						/>
					)
				}}
			/>
		</Box>
	);
};

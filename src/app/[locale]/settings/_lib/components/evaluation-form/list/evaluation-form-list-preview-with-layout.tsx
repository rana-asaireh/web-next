import React from 'react';
import {Box} from '@mantine/core';
import {KbDynamicHtml} from '@bloovo/web-core/ui';
import {IEvaluationFormListPreviewWithLayoutProps} from '@settings/_lib/models/evaluation-form.interface';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import {FeedBackForm} from '@settings/_lib/components/feedback-form/feedback-form';

/**
 * Renders evaluation form preview within a layout template.
 * Uses KbDynamicHtml to replace template variables and inject the evaluation form as React component.
 *
 * Template Variables:
 * - ${content} - Where the evaluation form is rendered (React component injection)
 * - ${company_name} - Company name from website settings
 * - ${logo} - Logo image element
 *
 */
export const EvaluationFormListPreviewWithLayout: React.FC<IEvaluationFormListPreviewWithLayoutProps> = ({
	layoutContent,
	categories,
	markingCriteria,
	recommendationOptions,
	evaluationFormName,
	contentRef
}) => {
	const {settings} = useWebsiteSettings();
	const templateVariables = {
		company_name: settings?.company_name || '',
		logo: <KbLogo />,
		content: (
			<FeedBackForm
				categories={categories}
				markingCriteria={markingCriteria}
				recommendationOptions={recommendationOptions}
				title={evaluationFormName}
				isPreviewMode
			/>
		)
	};

	return (
		<Box ref={contentRef}>
			<KbDynamicHtml template={layoutContent} variables={templateVariables} />
		</Box>
	);
};

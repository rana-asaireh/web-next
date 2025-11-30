import {useMemo} from 'react';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useKbLogo} from '@core-adapter/_lib/components/kb-logo/hooks/use-kb-logo';
import {
	replaceTemplateVariables,
	splitTemplateOnContent
} from '@settings/_lib/utils/survey-builder-list.utils';
import {
	IUseSurveyBuilderListPreviewWithLayoutParams,
	IUseSurveyBuilderListPreviewWithLayoutReturn
} from '@settings/_lib/models/survey-builder-list.interface';

/**
 * Hook to process layout template for survey preview.
 * Replaces template variables and splits content on ${content} placeholder.
 *
 * Template Variables:
 * - ${content} - Where the survey form is rendered
 * - ${company_name} - Company name from website settings
 * - ${logo} - Logo image element
 *
 * @see Angular: survey-layout-preview.component.ts
 */
export const useSurveyBuilderListPreviewWithLayout = ({
	layoutContent
}: IUseSurveyBuilderListPreviewWithLayoutParams): IUseSurveyBuilderListPreviewWithLayoutReturn => {
	const {settings} = useWebsiteSettings();
	const {logoUrl} = useKbLogo({});

	// Build template variables
	const templateVariables = useMemo(
		() => ({
			company_name: settings?.company_name || '',
			logo: logoUrl
				? `<img src="${logoUrl}" alt="Logo" style="max-height: 60px;" />`
				: ''
		}),
		[settings?.company_name, logoUrl]
	);

	// Process layout template - split into header (before survey) and footer (after survey)
	const {beforeContent: layoutHeader, afterContent: layoutFooter} =
		useMemo(() => {
			const processedTemplate = replaceTemplateVariables(
				layoutContent,
				templateVariables
			);

			return splitTemplateOnContent(processedTemplate);
		}, [layoutContent, templateVariables]);

	return {layoutHeader, layoutFooter};
};

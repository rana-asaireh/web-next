import {useLocale} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {TranslationDetails} from '@bloovo/web-core/ui';
import {useKbLogo} from '@core-adapter/_lib/components/kb-logo/hooks/use-kb-logo';
import {ISurveyBuilderActiveLayout} from '@settings/_lib/models/survey-builder-themes.interface';
import {
	getSurveyBuilderThemePreviewVariables,
	replaceTemplateVariables
} from '@settings/_lib/constants/survey-builder-theme-preview.templates';

export const useSurveyBuilderThemePreviewLayout = ({
	activeLayout
}: {
	activeLayout?: ISurveyBuilderActiveLayout;
}): {
	layoutParts: {beforeContent: string; afterContent: string};
} => {
	const {settings} = useWebsiteSettings();
	const locale = useLocale();
	const {logoUrl} = useKbLogo({});

	const companyName = settings
		? getFieldTranslation({
			field: settings,
			locale,
			translationKey: 'company_name' as keyof TranslationDetails
		}) || ''
		: '';

	const variables = getSurveyBuilderThemePreviewVariables({
		companyName,
		logoUrl: logoUrl ?? ''
	});

	if (!activeLayout?.content) {
		return {
			layoutParts: {beforeContent: '', afterContent: ''}
		};
	}

	const content = activeLayout.content;
	const contentIndex = content.indexOf('${content}');

	if (contentIndex === -1) {
		// No ${content} variable found, return the whole content as beforeContent with variables replaced
		const processedContent = replaceTemplateVariables(content, variables);

		return {
			layoutParts: {beforeContent: processedContent, afterContent: ''}
		};
	}

	const beforeContent = replaceTemplateVariables(content.substring(0, contentIndex), variables);
	const afterContent = replaceTemplateVariables(content.substring(contentIndex + '${content}'.length), variables);

	return {
		layoutParts: {
			beforeContent,
			afterContent
		}
	};
};

import {RefObject, useRef} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {getFieldTranslation, printDomElement} from '@bloovo/web-core/utils';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {
	IUseSurveyBuilderLayoutPreviewModalOptions,
	IUseSurveyBuilderLayoutPreviewModalReturn,
	ISurveyTheme
} from '@/app/[locale]/(protected)/settings/_lib/models/survey-builder-layout.interface';
import {TranslationDetails} from '@bloovo/web-core/ui';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getSurveyBuilderLayoutVariables} from '@settings/_lib/constants/survey-builder-layout.templates';
import {useKbLogo} from '@/app/[locale]/(core-adapter)/_lib/components/kb-logo/hooks/use-kb-logo';

/**
 * Hook that composes survey layout preview modal data:
 * - Resolves company name and logo from settings and locale.
 * - Replaces layout variables in the HTML content with actual values/placeholders.
 * - Fetches active theme if themeContent is not provided (similar to Angular's loadTheme fallback).
 * - Prepares the modal schema and print handler for the preview content.
 */
export const useSurveyBuilderLayoutPreviewModal = ({
	content,
	themeContent
}: IUseSurveyBuilderLayoutPreviewModalOptions): IUseSurveyBuilderLayoutPreviewModalReturn => {
	const t = useTranslations('survey_builder');
	const {settings} = useWebsiteSettings();
	const locale = useLocale();
	const {logoUrl} = useKbLogo({});
	const previewContentRef = useRef<HTMLDivElement | null>(null);
	const handlePrint = () => {
		printDomElement({
			element: previewContentRef.current
		});
	};

	const companyName = getFieldTranslation({
		field: settings,
		locale,
		translationKey: 'company_name' as keyof TranslationDetails
	});

	const {data: activeTheme} = useKbFetch<ISurveyTheme>({
		url: SURVEY_BUILDER_API_LINKS.GET_ACTIVE_THEME
	});

	const effectiveThemeContent = themeContent || activeTheme?.content;

	const getSurveyLayoutVariables = () => {
		if (!content) return {logo: '', company_name: '', content: ''};
		const themeStyleTag = effectiveThemeContent ? `<style>${effectiveThemeContent}</style>` : '';
		const variablesReplacement = getSurveyBuilderLayoutVariables({
			companyName,
			logoUrl: logoUrl ?? '',
			themeStyleTag,
			t
		});

		return variablesReplacement;
	};
	const surveyLayoutVariables = getSurveyLayoutVariables();

	return {
		surveyLayoutVariables,
		previewContentRef: previewContentRef as RefObject<HTMLDivElement>,
		handlePrint,
		effectiveThemeContent
	};
};

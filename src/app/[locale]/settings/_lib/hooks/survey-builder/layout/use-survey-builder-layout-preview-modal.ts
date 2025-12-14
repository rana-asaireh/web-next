import {RefObject, useMemo, useRef} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {getFieldTranslation, printDomElement} from '@bloovo/web-core/utils';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {
	IUseSurveyBuilderLayoutPreviewModalOptions,
	IUseSurveyBuilderLayoutPreviewModalReturn,
	ISurveyTheme
} from '@/app/[locale]/settings/_lib/models/survey-builder-layout.interface';
import {DynamicHtmlVariables, TranslationDetails} from '@bloovo/web-core/ui';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getStreamableFileUrlByNextServer} from '@/app/[locale]/(core-adapter)/_lib/utils/general';
import {getSurveyBuilderLayoutVariables} from '@settings/_lib/constants/survey-builder-layout.templates';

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
	const previewContentRef = useRef<HTMLDivElement | null>(null);
	const handlePrint = () => {
		printDomElement({
			element: previewContentRef.current
		});
	};

	const companyName = useMemo(() => {
		return getFieldTranslation({
			field: settings,
			locale,
			translationKey: 'company_name' as keyof TranslationDetails
		});
	}, [settings, locale]);

	// Fetch active theme (we need it for themeContent)
	const shouldFetchTheme = !themeContent;
	const {data: activeTheme} = useKbFetch<ISurveyTheme>({
		url: SURVEY_BUILDER_API_LINKS.GET_ACTIVE_THEME,
		shouldHitApi: shouldFetchTheme,
		swrOptions: {
			revalidateOnMount: shouldFetchTheme
		}
	});

	const effectiveThemeContent = themeContent || activeTheme?.content;

	const logoUrl = useMemo(() => {
		const localeUpper = locale.toUpperCase();
		const logoId = settings?.logo?.translations?.[localeUpper] || settings?.logo?.logo;
		if (!logoId || typeof logoId !== 'string' || !logoId.trim()) return '';
		const url = getStreamableFileUrlByNextServer({id: logoId});

		return url;
	}, [settings, locale]);

	const surveyLayoutVariables = useMemo(() => {
		if (!content) return '';
		const themeStyleTag = effectiveThemeContent ? `<style>${effectiveThemeContent}</style>` : '';
		const variablesReplacement = getSurveyBuilderLayoutVariables({companyName, logoUrl, themeStyleTag, t});

		return variablesReplacement;
	}, [content, companyName, logoUrl, effectiveThemeContent]);

	return {
		surveyLayoutVariables: surveyLayoutVariables as DynamicHtmlVariables,
		previewContentRef: previewContentRef as RefObject<HTMLDivElement>,
		handlePrint,
		effectiveThemeContent
	};
};

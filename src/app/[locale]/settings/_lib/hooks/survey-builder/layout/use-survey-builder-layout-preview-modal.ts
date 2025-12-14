import {RefObject, useMemo, useRef} from 'react';
import {useLocale} from 'next-intl';
import {getFieldTranslation, printDomElement} from '@bloovo/web-core/utils';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {
	IUseSurveyBuilderLayoutPreviewModalOptions,
	IUseSurveyBuilderLayoutPreviewModalReturn,
	ISurveyTheme
} from '@/app/[locale]/settings/_lib/models/survey-builder-layout.interface';
import {TranslationDetails} from '@bloovo/web-core/ui';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getStreamableFileUrlByNextServer} from '@/app/[locale]/(core-adapter)/_lib/utils/general';

/**
 * Hook that composes survey layout preview modal data:
 * - Resolves company name and logo from settings and locale.
 * - Replaces layout variables in the HTML content with actual values/placeholders.
 * - Fetches active theme if themeContent is not provided (similar to Angular's loadTheme fallback).
 * - Prepares the modal schema and print handler for the preview content.
 */
export const useSurveyBuilderLayoutPreviewModal = ({
	content,
	themeContent,
	ratingScaleTitle,
	commentsTitle
}: IUseSurveyBuilderLayoutPreviewModalOptions): IUseSurveyBuilderLayoutPreviewModalReturn => {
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

	const processedContent = useMemo(() => {
		if (!content) return '';
		// Generate the rating scale and comments section HTML with theme CSS
		const logoReplacement = `<img src="${logoUrl}" alt="logo" style="width: 100px; height: 60px;" />`;
		const themeStyleTag = effectiveThemeContent ? `<style>${effectiveThemeContent}</style>` : '';

		const ratingScaleSection = `
			${themeStyleTag}
			<div class="standard-evaluation-form" style="display: flex; flex-direction: column; gap: 1rem;">
				<p style="text-align: center; font-size: 24px; font-weight: 500; margin: 1rem 0;">
					${ratingScaleTitle}
				</p>
				<div style="display: flex; flex-direction: column; gap: 1rem;">
					<p style="font-size: 1.125rem; font-weight: 500;">
						${commentsTitle}
					</p>
					<textarea disabled style="min-height: 125px; padding: 0.5rem; border: 1px solid #ced4da; border-radius: 4px; font-family: inherit; resize: vertical;"></textarea>
				</div>
			</div>
		`;

		const contentReplacement = `${ratingScaleSection}`;

		return content
			.replace(/\$\{company_name\}/g, companyName)
			.replace(/\$\{logo\}/g, logoReplacement)
			.replace(/\$\{content\}/g, contentReplacement);
	}, [content, companyName, logoUrl, ratingScaleTitle, commentsTitle, effectiveThemeContent]);

	return {
		processedContent,
		previewContentRef: previewContentRef as RefObject<HTMLDivElement>,
		handlePrint,
		effectiveThemeContent
	};
};

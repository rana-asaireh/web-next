import {RefObject, useMemo, useRef} from 'react';
import {useLocale} from 'next-intl';
import {getFieldTranslation, printDomElement} from '@bloovo/web-core/utils';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {
	IUseSurveyBuilderLayoutPreviewModalOptions,
	IUseSurveyBuilderLayoutPreviewModalReturn,
	ISurveyTheme
} from '@settings/_lib/models/survey-builder.interface';
import {TranslationDetails} from '@bloovo/web-core/ui';
import {SURVEY_BUILDER_PLACEHOLDERS} from '@settings/_lib/constants/survey-builder.constant';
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
		// Create a style element with print media query to force background colors
		const printColorAdjustId = 'survey-print-color-adjust';
		let printColorAdjustStyle = document.getElementById(printColorAdjustId) as HTMLStyleElement;

		if (!printColorAdjustStyle) {
			printColorAdjustStyle = document.createElement('style');
			printColorAdjustStyle.id = printColorAdjustId;
			printColorAdjustStyle.setAttribute('media', 'print');
			printColorAdjustStyle.textContent = `
				@media print {
					* {
						-webkit-print-color-adjust: exact !important;
						print-color-adjust: exact !important;
						color-adjust: exact !important;
					}
				}
			`;
			document.head.appendChild(printColorAdjustStyle);
		}

		// Inject theme CSS into document head before printing to ensure it's available
		if (effectiveThemeContent) {
			const styleElement = document.createElement('style');
			styleElement.textContent = effectiveThemeContent;
			styleElement.id = 'survey-builder-print-styles';
			document.head.appendChild(styleElement);

			printDomElement({
				element: previewContentRef.current
			});

			// Clean up: remove the injected style after a delay to ensure print dialog has opened
			setTimeout(() => {
				const injectedStyle = document.getElementById('survey-builder-print-styles');
				if (injectedStyle) {
					injectedStyle.remove();
				}
			}, 1000);
		} else {
			printDomElement({
				element: previewContentRef.current
			});
		}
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
		// Use custom tag that will be replaced with React component for logo with fallback
		const escapedLogoUrl = logoUrl ? logoUrl.replace(/"/g, '&quot;').replace(/'/g, '&#39;') : '';
		const logoReplacement = escapedLogoUrl
			? `<survey-builder-logo data-logo-url="${escapedLogoUrl}"></survey-builder-logo>`
			: `<survey-builder-logo></survey-builder-logo>`;

		// Generate the rating scale and comments section HTML with theme CSS
		const themeStyleTag = effectiveThemeContent ? `<style>${effectiveThemeContent}</style>` : '';

		const ratingScaleSection = `
			${themeStyleTag}
			<div class="standard-evaluation-form" style="display: flex; flex-direction: column; gap: 1rem;">
				<p style="text-align: center; font-size: 24px; font-weight: 500; margin: 1rem 0;">
					${ratingScaleTitle || SURVEY_BUILDER_PLACEHOLDERS.RATING_SCALE_TITLE}
				</p>
				<div style="display: flex; flex-direction: column; gap: 1rem;">
					<p style="font-size: 1.125rem; font-weight: 500;">
						${commentsTitle || SURVEY_BUILDER_PLACEHOLDERS.COMMENTS_TITLE}
					</p>
					<textarea disabled style="min-height: 125px; padding: 0.5rem; border: 1px solid #ced4da; border-radius: 4px; font-family: inherit; resize: vertical;"></textarea>
				</div>
			</div>
		`;

		const contentReplacement = `${SURVEY_BUILDER_PLACEHOLDERS.CONTENT}${ratingScaleSection}`;

		return content
			.replace(/\$\{company_name\}/g, companyName || SURVEY_BUILDER_PLACEHOLDERS.COMPANY_NAME)
			.replace(/\$\{logo\}/g, logoReplacement)
			.replace(/\$\{content\}/g, contentReplacement)
			.replace(/<table>/g, SURVEY_BUILDER_PLACEHOLDERS.TABLE_STYLE);
	}, [content, companyName, logoUrl, ratingScaleTitle, commentsTitle, effectiveThemeContent]);

	return {
		processedContent,
		previewContentRef: previewContentRef as RefObject<HTMLDivElement>,
		handlePrint,
		effectiveThemeContent
	};
};

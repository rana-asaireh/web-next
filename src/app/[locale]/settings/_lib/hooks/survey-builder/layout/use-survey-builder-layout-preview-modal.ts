import {RefObject, useMemo, useRef} from 'react';
import {useLocale} from 'next-intl';
import {getFieldTranslation, getStreamableFileUrl, printDomElement} from '@bloovo/web-core/utils';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {
	IUseSurveyBuilderLayoutPreviewModalOptions,
	IUseSurveyBuilderLayoutPreviewModalReturn
} from '@settings/_lib/models/survey-builder.interface';
import {TranslationDetails} from '@bloovo/web-core/ui';
import {SURVEY_BUILDER_PLACEHOLDERS} from '@settings/_lib/constants/survey-builder.constant';

/**
 * Hook that composes survey layout preview modal data:
 * - Resolves company name and logo from settings and locale.
 * - Replaces layout variables in the HTML content with actual values/placeholders.
 * - Prepares the modal schema and print handler for the preview content.
 */
export const useSurveyBuilderLayoutPreviewModal = ({
	content
}: IUseSurveyBuilderLayoutPreviewModalOptions): IUseSurveyBuilderLayoutPreviewModalReturn => {
	const {settings} = useWebsiteSettings();
	const locale = useLocale();
	const previewContentRef = useRef<HTMLDivElement | null>(null);
	const handlePrint = () => {
		printDomElement({
			element: previewContentRef.current
		});
	};

	const {companyName, logoUrl} = useMemo(() => {
		const name = getFieldTranslation({
			field: settings,
			locale,
			translationKey: 'company_name' as keyof TranslationDetails
		});

		const localeUpper = locale.toUpperCase();
		const logoId = settings?.logo?.translations?.[localeUpper] || settings?.logo?.logo;
		const url =
			logoId && typeof logoId === 'string' && logoId.trim()
				? getStreamableFileUrl({id: logoId, fileApiConfig: FILE_API_CONFIG})
				: '';

		return {companyName: name, logoUrl: url};
	}, [settings, locale]);

	const processedContent = useMemo(() => {
		if (!content) return '';

		const logoReplacement = logoUrl
			? `<img src="${logoUrl}" alt="Logo" style="max-height: 60px; max-width: 150px;" />`
			: SURVEY_BUILDER_PLACEHOLDERS.LOGO;

		return content
			.replace(/\$\{company_name\}/g, companyName || SURVEY_BUILDER_PLACEHOLDERS.COMPANY_NAME)
			.replace(/\$\{logo\}/g, logoReplacement)
			.replace(/\$\{content\}/g, SURVEY_BUILDER_PLACEHOLDERS.CONTENT)
			.replace(/<table>/g, SURVEY_BUILDER_PLACEHOLDERS.TABLE_STYLE);
	}, [content, companyName, logoUrl]);

	return {
		processedContent,
		previewContentRef: previewContentRef as RefObject<HTMLDivElement>,
		handlePrint
	};
};

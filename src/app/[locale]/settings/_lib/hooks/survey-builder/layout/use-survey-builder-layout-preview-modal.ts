import {RefObject, useRef} from 'react';
import {useLocale} from 'next-intl';
import {getFieldTranslation, getStreamableFileUrl} from '@bloovo/web-core/utils';
import {usePrintElement} from '@core-adapter/_lib/hooks/use-print-element';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {
	IUseSurveyBuilderLayoutPreviewModalOptions,
	IUseSurveyBuilderLayoutPreviewModalReturn
} from '@settings/_lib/models/survey-builder.interface';
import {TranslationDetails} from '@bloovo/web-core/ui';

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
	const {handlePrint} = usePrintElement({
		contentRef: previewContentRef as RefObject<HTMLElement>
	});

	const localeUpper = locale.toUpperCase();

	const companyName = getFieldTranslation({
		field: settings,
		locale,
		translationKey: 'company_name' as keyof TranslationDetails
	});

	let logoUrl = '';

	if (settings?.logo) {
		const logoId = settings.logo.translations?.[localeUpper] || settings.logo.logo;

		if (typeof logoId === 'string' && logoId.trim().length > 0) {
			logoUrl = getStreamableFileUrl({
				id: logoId,
				fileApiConfig: FILE_API_CONFIG
			});
		}
	}

	let processedContent = '';

	if (content) {
		let processed = content;

		processed = processed.replace(/\$\{company_name\}/g, companyName || '[Company Name]');

		if (logoUrl) {
			processed = processed.replace(
				/\$\{logo\}/g,
				`<img src="${logoUrl}" alt="Logo" style="max-height: 60px; max-width: 150px;" />`
			);
		} else {
			processed = processed.replace(
				/\$\{logo\}/g,
				'<div style="height: 60px; width: 150px; background: #f0f0f0; display: flex; align-items: center; justify-content: center; border: 1px solid #ddd;">[Logo]</div>'
			);
		}

		processed = processed.replace(
			/\$\{content\}/g,
			'<div style="padding: 20px; border: 2px dashed #ccc; background: #f9f9f9; text-align: center; color: #666;">[Survey Form Content - Rating Scale, General Comments, etc. will appear here]</div>'
		);

		processed = processed.replace(/<table>/g, '<table style="display:table;width:100%;border-style:hidden">');

		processedContent = processed;
	}

	return {
		processedContent,
		previewContentRef: previewContentRef as RefObject<HTMLDivElement>,
		handlePrint
	};
};

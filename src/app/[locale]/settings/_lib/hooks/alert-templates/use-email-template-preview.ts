import {useMemo} from 'react';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {getStreamableFileUrl} from '@bloovo/web-core/utils';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {
	IUseEmailTemplatePreview,
	IUseEmailTemplatePreviewProps
} from '@settings/_lib/models/alert-templates/alert-templates.interface';

export const useEmailTemplatePreview = ({
	subject,
	content,
	isCustom,
	layoutContent,
	t
}: IUseEmailTemplatePreviewProps): IUseEmailTemplatePreview => {
	const {settings} = useWebsiteSettings();

	const displaySubject = subject || t('no_subject');
	const displayContent = content || t('no_content');

	// Process layout content with string replacements for non-custom templates
	const processedLayoutContent = useMemo(() => {
		if (isCustom || !layoutContent) {
			return null;
		}

		const currentYear = new Date().getFullYear().toString();
		const companyName = settings?.company_name || '';
		const logoId = settings?.logo?.logo;
		const logoUrl = logoId
			? `<img src="${getStreamableFileUrl({id: logoId, fileApiConfig: FILE_API_CONFIG})}" alt="${companyName}" class="logo-img" />`
			: '';

		return layoutContent
			.replace(/\$\{logo_url\}/g, logoUrl)
			.replace(/\$\{content\}/g, displayContent)
			.replace(/\$\{year\}/g, currentYear)
			.replace(/\$\{company_name\}/g, companyName);
	}, [isCustom, layoutContent, settings?.company_name, settings?.logo, displayContent]);

	return {
		displaySubject,
		displayContent,
		processedLayoutContent
	};
};

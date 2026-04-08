import {useMemo} from 'react';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {
	IUseEmailTemplatePreview,
	IUseEmailTemplatePreviewProps
} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';

export const useEmailTemplatePreview = ({
	subject,
	content,
	isCustom,
	layoutContent,
	t
}: IUseEmailTemplatePreviewProps): IUseEmailTemplatePreview => {
	const {settings} = useWebsiteSettings();
	const {company_name, logo} = settings || {};
	const displaySubject = subject || t('no_subject');
	const displayContent = content || t('no_content');

	// Process layout content with string replacements for non-custom templates
	const processedLayoutContent = useMemo(() => {
		if (isCustom || !layoutContent) {
			return null;
		}

		const currentYear = new Date().getFullYear().toString();
		const companyName = company_name || '';
		const logoId = logo?.logo;
		const logoUrl = logoId ? `${(<KbLogo />)}` : '';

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

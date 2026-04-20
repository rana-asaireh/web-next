import {Box} from '@mantine/core';
import {useLocale} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {DynamicHtmlVariables, TranslationDetails} from '@bloovo/web-core/ui';
import {useForm} from 'react-hook-form';
import {SurveyBuilderThemeForm} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-form';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';

export const useSurveyBuilderThemePreviewLayout = ({
	themeContent
}: {
	themeContent: string;
}): {
	surveyBuilderThemeVariables: DynamicHtmlVariables;
} => {
	const {settings} = useWebsiteSettings();
	const locale = useLocale();
	const methods = useForm({});
	const companyName = settings
		? getFieldTranslation({
				field: settings,
				locale,
				translationKey: 'company_name' as keyof TranslationDetails
			}) || ''
		: '';

	const surveyBuilderThemeVariables = {
		company_name: companyName,
		logo: (
			<Box my="md">
				<KbLogo />
			</Box>
		),
		content: <SurveyBuilderThemeForm methods={methods} themeContent={themeContent} />
	};

	return {
		surveyBuilderThemeVariables
	};
};

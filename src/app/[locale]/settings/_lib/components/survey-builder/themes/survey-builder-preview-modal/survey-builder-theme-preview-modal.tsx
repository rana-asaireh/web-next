import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {ISurveyBuilderThemePreviewModalProps} from '@settings/_lib/models/survey-builder-themes.interface';
import {useTranslations} from 'next-intl';
import {useSurveyBuilderThemeModal} from '@settings/_lib/hooks/survey-builder/themes/use-survey-builder-theme-modal';
import {useSurveyBuilderActiveLayout} from '@settings/_lib/hooks/survey-builder/layout/use-survey-builder-active-layout';
import {useSurveyBuilderThemePreviewLayout} from '@settings/_lib/hooks/survey-builder/themes/use-survey-builder-theme-preview-layout';
import {KbDynamicHtml} from '@bloovo/web-core/ui';

export const SurveyBuilderThemePreviewModal = ({
	opened,
	onClose,
	themeContent
}: ISurveyBuilderThemePreviewModalProps): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const {handlePrint} = useSurveyBuilderThemeModal();
	const {activeLayout} = useSurveyBuilderActiveLayout();
	const {surveyBuilderThemeVariables} = useSurveyBuilderThemePreviewLayout({themeContent});
	const surveyContentRef = React.useRef<HTMLDivElement>(null);

	return (
		<KbModal
			modalSchema={{
				title: t('survey_form'),
				size: 'xl',
				closeIcon: true,
				submitLabel: t('print')
			}}
			opened={opened}
			onCloseModal={onClose}
			onSubmitClick={() => handlePrint(surveyContentRef.current)}
		>
			<div ref={surveyContentRef}>
				<KbDynamicHtml
					template={activeLayout?.content || themeContent}
					variables={surveyBuilderThemeVariables}
				/>
			</div>
		</KbModal>
	);
};

import React from 'react';
import {ScrollArea} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {ISurveyBuilderThemePreviewModalProps} from '@settings/_lib/models/survey-builder-themes.interface';
import {useTranslations} from 'next-intl';
import {useSurveyBuilderThemeModal} from '@settings/_lib/hooks/survey-builder/themes/use-survey-builder-theme-modal';
import {useForm} from 'react-hook-form';
import {SurveyBuilderThemeForm} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-form';
import {useSurveyBuilderActiveLayout} from '@settings/_lib/hooks/survey-builder/layout/use-survey-builder-active-layout';
import {useSurveyBuilderThemePreviewLayout} from '@settings/_lib/hooks/survey-builder/themes/use-survey-builder-theme-preview-layout';
import {KbSafeHtml} from '@bloovo/web-core/ui';

export const SurveyBuilderThemePreviewModal = ({
	opened,
	onClose,
	themeContent,
	isRadio
}: ISurveyBuilderThemePreviewModalProps): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const {handlePrint, categories, markingCriteria} = useSurveyBuilderThemeModal();
	const {activeLayout} = useSurveyBuilderActiveLayout();
	const {layoutParts} = useSurveyBuilderThemePreviewLayout({activeLayout});
	const surveyContentRef = React.useRef<HTMLDivElement>(null);
	const methods = useForm({});

	// If we have an active layout, render it with the form embedded
	if (activeLayout && layoutParts) {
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
				<ScrollArea h="70vh">
					<div ref={surveyContentRef}>
						{layoutParts.beforeContent && <KbSafeHtml html={layoutParts.beforeContent} />}
						<SurveyBuilderThemeForm
							methods={methods}
							themeContent={themeContent}
							markingCriteria={markingCriteria}
							categories={categories}
							isRadio={isRadio}
							t={t}
							isPreviewMode={true}
						/>
						{layoutParts.afterContent && <KbSafeHtml html={layoutParts.afterContent} />}
					</div>
				</ScrollArea>
			</KbModal>
		);
	}

	// Fallback to original implementation if no layout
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
			<SurveyBuilderThemeForm
				methods={methods}
				themeContent={themeContent}
				markingCriteria={markingCriteria}
				categories={categories}
				isRadio={isRadio}
				t={t}
				isPreviewMode={true}
			/>
		</KbModal>
	);
};

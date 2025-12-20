import React from 'react';
import {Box, Text} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {parseIsRadioFromTheme} from '@settings/_lib/utils/survey-builder/theme/survey-builder-theme-schema';
import {ISurveyBuilderThemePreviewModalProps} from '@settings/_lib/models/survey-builder-themes.interface';
import {Flex, Stack} from '@mantine/core';
import {SurveyBuilderThemePreviewCategory} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-category';
import {useTranslations} from 'next-intl';
import {SurveyBuilderThemePreviewComments} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-comments';
import {useSurveyBuilderThemeModal} from '@settings/_lib/hooks/survey-builder/themes/use-survey-builder-theme-modal';
import {KbSafeCSS} from '@bloovo/web-core/ui';
import {FormProvider, useForm} from 'react-hook-form';

export const SurveyBuilderThemePreviewModal = ({
	opened,
	onClose,
	themeContent
}: ISurveyBuilderThemePreviewModalProps): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const {categories, markingCriteria, handlePrint} = useSurveyBuilderThemeModal();
	const isRadio = parseIsRadioFromTheme(themeContent || '');
	const surveyContentRef = React.useRef<HTMLDivElement>(null);
	const methods = useForm({
		defaultValues: {
			question: '',
			comments: '',
			radio_group: ''
		}
	});

	const onPrintClick = () => {
		handlePrint(surveyContentRef.current);
	};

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
			onSubmitClick={onPrintClick}
		>
			<FormProvider {...methods}>
				<Box ref={surveyContentRef} id="survey" className="standard-evaluation-form">
					{/* Apply theme CSS - Theme may set background color (e.g., green for Green Theme) */}
					{themeContent && <KbSafeCSS css={themeContent} />}
					{/* form UI */}
					<Flex direction="column" align="center" px={{base: 'sm', md: 'xl'}}>
						<Stack gap="md" w="100%">
							<Text ta="center" size="24px" my="md" fw={500}>
								{t('rating_scale')}
							</Text>
							<Flex justify="center" gap="xs">
								{markingCriteria.map((criteria) => (
									<Text
										key={criteria.value}
										size="sm"
										p="sm"
										c="white"
										ta="center"
										flex={1}
										bg="primary"
										bdrs="md"
									>
										{criteria.name}
									</Text>
								))}
							</Flex>
							{/* Categories Section */}
							{categories.map((category) => (
								<SurveyBuilderThemePreviewCategory
									key={category._id}
									category={category}
									isRadio={isRadio}
								/>
							))}
							{/* General Comments Section */}
							<Stack mt="md">
								<SurveyBuilderThemePreviewComments title={t('general_comments_justification')} />
							</Stack>
						</Stack>
					</Flex>
				</Box>
			</FormProvider>
		</KbModal>
	);
};

'use client';

import React from 'react';
import {Box, Text} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {parseIsRadioFromTheme} from '@/app/[locale]/settings/_lib/utils/survey-builder/theme/survey-builder-theme-schema';
import {ISurveyBuilderThemePreviewModalProps} from '@settings/_lib/models/survey-builder.interface';
import {Flex, Stack} from '@mantine/core';
import {SurveyBuilderThemePreviewCategory} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-category';
import {useTranslations} from 'next-intl';
import {SurveyBuilderThemePreviewComments} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-comments';
import {useSurveyBuilderThemeModal} from '@settings/_lib/hooks/survey-builder/themes/use-survey-builder-theme-modal';

export const SurveyBuilderThemePreviewModal = ({
	opened,
	onClose,
	themeContent
}: ISurveyBuilderThemePreviewModalProps): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const {categories, markingCriteria} = useSurveyBuilderThemeModal();
	const isRadio = parseIsRadioFromTheme(themeContent || '');

	return (
		<KbModal
			modalSchema={{
				title: t('survey_form'),
				size: 'xl',
				closeIcon: true,
				submitLabel: t('print')
			}}
			opened={opened}
			setOpened={(value: boolean) => {
				if (!value) {
					onClose();
				}
			}}
			onCloseModal={onClose}
		>
			<Box id="survey" w="100%" className="standard-evaluation-form" px="xl">
				{/* Apply theme CSS - Theme may set background color (e.g., green for Green Theme) */}
				{themeContent && <style dangerouslySetInnerHTML={{__html: themeContent}} />}
				{/* form UI */}
				<Flex direction="column" w="100%" align="center">
					<Stack w="100%" gap="md">
						<Stack w="100%" gap="md">
							<Text ta="center" size="24px" my="md" fw={500}>
								{t('rating_scale')}
							</Text>
							<Flex w="100%" justify="center" gap="xs">
								{markingCriteria.map((criterion) => (
									<Text
										key={criterion.value}
										size="sm"
										p="sm"
										c="white"
										ta="center"
										flex={1}
										bg="primary"
										bdrs="md"
									>
										{criterion.name}
									</Text>
								))}
							</Flex>
						</Stack>
						{/* Categories Section */}
						{categories.map((category, categoryIndex) => (
							<SurveyBuilderThemePreviewCategory
								key={category._id || categoryIndex}
								category={category}
								isRadio={isRadio}
							/>
						))}
					</Stack>
					{/* General Comments Section */}
					<Stack mt="md" w="100%">
						<SurveyBuilderThemePreviewComments title={t('general_comments')} />
					</Stack>
				</Flex>
			</Box>
		</KbModal>
	);
};

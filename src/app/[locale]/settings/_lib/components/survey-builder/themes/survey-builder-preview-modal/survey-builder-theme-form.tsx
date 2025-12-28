import React from 'react';
import {Box, Flex, Stack, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbSafeCSS} from '@bloovo/web-core/ui';
import {SurveyBuilderThemePreviewCategory} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-category';
import {SurveyBuilderThemePreviewComments} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-comments';
import {ISurveyBuilderThemeFormProps} from '@settings/_lib/models/survey-builder-themes.interface';

export const SurveyBuilderThemeForm = ({
	methods,
	themeContent,
	markingCriteria,
	categories,
	isRadio,
	t,
	isPreviewMode
}: ISurveyBuilderThemeFormProps): React.ReactElement => {
	return (
		<FormProvider {...methods}>
			<Box className="standard-evaluation-form">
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
									key={criteria.name}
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
								isPreviewMode={isPreviewMode}
							/>
						))}
						{/* General Comments Section */}
						<Stack mt="md">
							<SurveyBuilderThemePreviewComments
								title={t('general_comments_justification')}
								isPreviewMode={isPreviewMode}
							/>
						</Stack>
					</Stack>
				</Flex>
			</Box>
		</FormProvider>
	);
};

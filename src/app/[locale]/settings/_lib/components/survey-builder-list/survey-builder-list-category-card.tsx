import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {ActionIcon, Divider, Grid, Group, Stack, Text} from '@mantine/core';
import React, {memo} from 'react';
import {useTranslations} from 'next-intl';
import {IconTrash} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {SurveyBuilderListDeleteModal} from './survey-builder-list-delete-modal';
import {ISurveyBuilderListCategoryCardProps} from '@settings/_lib/models/survey-builder-list.interface';
import SurveyBuilderListCategoryCriteriasSection from './survey-builder-list-category-criterias-section';
import SurveyBuilderListCategoryTotalWeightInput from './survey-builder-list-category-total-weight-input';
import {useSurveyBuilderListCategoryCard} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-category-card';

export const SurveyBuilderListCategoryCard: React.FC<
	ISurveyBuilderListCategoryCardProps
> = ({categoryIndex, category, onRemove}) => {
	const t = useTranslations('survey_builder_list');
	const categoryKey = `categories.${categoryIndex}`;
	const {categoryName, opened, open, close, handleRemove} =
		useSurveyBuilderListCategoryCard({category, onRemove});

	return (
		<KbListPrimaryCard>
			<Stack>
				<Group justify="space-between">
					<Text fw={500}>{categoryName}</Text>
					<ActionIcon
						variant="outline"
						c={LAYOUT_COLORS.DANGER_COLOR}
						color={LAYOUT_COLORS.DANGER_COLOR}
						onClick={open}
						size="md"
					>
						<IconTrash />
					</ActionIcon>
				</Group>
				<Divider />
				<Grid gutter="sm">
					<SurveyBuilderListCategoryTotalWeightInput
						categoryKey={categoryKey}
					/>
				</Grid>
				<SurveyBuilderListCategoryCriteriasSection
					categoryKey={categoryKey}
				/>
			</Stack>
			<SurveyBuilderListDeleteModal
				opened={opened}
				onClose={close}
				onConfirm={handleRemove}
				message={t('remove_section_confirmation')}
			/>
		</KbListPrimaryCard>
	);
};

export default memo(SurveyBuilderListCategoryCard);

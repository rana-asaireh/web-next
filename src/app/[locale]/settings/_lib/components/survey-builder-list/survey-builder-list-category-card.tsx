import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {ActionIcon, Divider, Group, Stack, Text} from '@mantine/core';
import React, {memo} from 'react';
import {useTranslations} from 'next-intl';
import {IconTrash} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {SurveyBuilderListDeleteModal} from './survey-builder-list-delete-modal';
import {ISurveyBuilderListCategoryCardProps} from '@settings/_lib/models/survey-builder.interface';
import SurveyBuilderListCategoryCriteriasSection from './survey-builder-list-category-criterias-section';
import {useSurveyBuilderListCategoryCard} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-category-card';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getSurveyBuilderCategoryCriteriaSchema} from '@settings/_lib/utils/survey-builder-list.schema';

export const SurveyBuilderListCategoryCard: React.FC<ISurveyBuilderListCategoryCardProps> = ({
	categoryIndex,
	category,
	onRemove
}) => {
	const t = useTranslations('survey_builder');
	const categoryKey = `categories.${categoryIndex}`;
	const {categoryName, opened, open, close, handleRemove} = useSurveyBuilderListCategoryCard({category, onRemove});
	const weightInputSchema = {
		...getSurveyBuilderCategoryCriteriaSchema({t}).children?.[0],
		name: `${categoryKey}.weight`
	};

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
				{/* Category Total weight input */}
				<KbInputsRenderer inputSchema={weightInputSchema} />
				<SurveyBuilderListCategoryCriteriasSection categoryKey={categoryKey} />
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

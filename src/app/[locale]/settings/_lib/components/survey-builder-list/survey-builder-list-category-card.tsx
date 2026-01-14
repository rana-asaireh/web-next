import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {ActionIcon, Divider, Grid, Group, Stack, Text} from '@mantine/core';
import React, {memo} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {IconTrash} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {SurveyBuilderListCategoryDeleteModal} from './survey-builder-list-category-delete-modal';
import {ISurveyBuilderListCategoryCardProps} from '@settings/_lib/models/survey-builder.interface';
import SurveyBuilderListCategoryCriteriasSection from './survey-builder-list-category-criterias-section';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getSurveyBuilderCategoryCriteriaSchema} from '@settings/_lib/utils/survey-builder-list.schema';
import {useDisclosure} from '@mantine/hooks';
import {getFieldTranslation} from '@bloovo/web-core/utils';

export const SurveyBuilderListCategoryCard: React.FC<ISurveyBuilderListCategoryCardProps> = ({
	categoryIndex,
	category,
	onRemove
}) => {
	const t = useTranslations('survey_builder');
	const [opened, {open, close}] = useDisclosure(false);
	const locale = useLocale();
	const categoryName = getFieldTranslation({
		field: category,
		translationKey: 'name',
		locale
	});
	const categoryKey = `categories.${categoryIndex}`;
	const totalWeightInputSchema = {
		...getSurveyBuilderCategoryCriteriaSchema({t}).children?.[0],
		name: `${categoryKey}.weight`
	};

	const handleRemove = () => {
		onRemove(category._id);
		close();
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
				<Grid>
					<Grid.Col span={{base: 12, md: 10, lg: 8}}>
						<KbInputsRenderer inputSchema={totalWeightInputSchema} />
					</Grid.Col>
				</Grid>
				<SurveyBuilderListCategoryCriteriasSection categoryKey={categoryKey} />
			</Stack>
			<SurveyBuilderListCategoryDeleteModal
				opened={opened}
				onClose={close}
				onConfirm={handleRemove}
				message={t('remove_section_confirmation')}
			/>
		</KbListPrimaryCard>
	);
};

export default memo(SurveyBuilderListCategoryCard);

import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {ActionIcon, Divider, Grid, Group, Stack, Text, Tooltip} from '@mantine/core';
import React, {memo} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {IconTrash, IconArrowUp, IconArrowDown} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {EvaluationFormListCategoryDeleteModal} from './evaluation-form-list-category-delete-modal';
import {IEvaluationFormListCategoryCardProps} from '@settings/_lib/models/evaluation-form.interface';
import EvaluationFormListCategoryCriteriasSection from './evaluation-form-list-category-criterias-section';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getEvaluationFormCategoryCriteriaSchema} from '@settings/_lib/utils/evaluation-form-list.schema';
import {useDisclosure} from '@mantine/hooks';
import {getFieldTranslation} from '@bloovo/web-core/utils';

export const EvaluationFormListCategoryCard: React.FC<IEvaluationFormListCategoryCardProps> = ({
	categoryIndex,
	category,
	isFirstItem,
	isLastItem,
	onRemove,
	onMoveUp,
	onMoveDown
}) => {
	const t = useTranslations('evaluation_form');
	const [opened, {open, close}] = useDisclosure(false);
	const locale = useLocale();
	const categoryName = getFieldTranslation({
		field: category,
		translationKey: 'name',
		locale
	});
	const categoryKey = `categories.${categoryIndex}`;
	const totalWeightInputSchema = {
		...getEvaluationFormCategoryCriteriaSchema({t}).children?.[0],
		name: `${categoryKey}.weight`
	};

	const handleRemove = () => {
		onRemove(category._id);
		close();
	};

	const showMoveButtons = !isFirstItem || !isLastItem;

	return (
		<KbListPrimaryCard>
			<Stack>
				<Group justify="space-between">
					<Text fw="bold">{categoryName}</Text>
					<Group gap="xs">
						{showMoveButtons && !isFirstItem && (
							<Tooltip label={t('move_up')}>
								<ActionIcon variant="light" onClick={() => onMoveUp(categoryIndex)} size="md">
									<IconArrowUp size={18} />
								</ActionIcon>
							</Tooltip>
						)}
						{showMoveButtons && !isLastItem && (
							<Tooltip label={t('move_down')}>
								<ActionIcon variant="light" onClick={() => onMoveDown(categoryIndex)} size="md">
									<IconArrowDown size={18} />
								</ActionIcon>
							</Tooltip>
						)}
						<Tooltip label={t('delete_section')}>
							<ActionIcon
								variant="outline"
								c={LAYOUT_COLORS.DANGER_COLOR}
								color={LAYOUT_COLORS.DANGER_COLOR}
								onClick={open}
								size="md"
							>
								<IconTrash />
							</ActionIcon>
						</Tooltip>
					</Group>
				</Group>
				<Divider />
				{/* Category Total weight input */}
				<Grid>
					<Grid.Col span={{base: 12, md: 4}}>
						<KbInputsRenderer inputSchema={totalWeightInputSchema} />
					</Grid.Col>
				</Grid>
				<EvaluationFormListCategoryCriteriasSection categoryKey={categoryKey} />
			</Stack>
			<EvaluationFormListCategoryDeleteModal
				opened={opened}
				onClose={close}
				onConfirm={handleRemove}
				message={t('remove_section_confirmation')}
			/>
		</KbListPrimaryCard>
	);
};

export default memo(EvaluationFormListCategoryCard);

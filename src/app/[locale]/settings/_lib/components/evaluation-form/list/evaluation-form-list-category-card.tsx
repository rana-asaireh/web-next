import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {ActionIcon, Divider, Grid, Group, Stack, Text} from '@mantine/core';
import React, {memo} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {IconTrash} from '@tabler/icons-react';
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
	onRemove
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

	return (
		<KbListPrimaryCard>
			<Stack>
				<Group justify="space-between">
					<Text fw="bold">{categoryName}</Text>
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

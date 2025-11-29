import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {
	ActionIcon,
	Box,
	Divider,
	Grid,
	GridCol,
	Group,
	Stack,
	Text
} from '@mantine/core';
import React from 'react';
import {useTranslations} from 'next-intl';
import {SurveyBuilderListCategoryCriteriaForm} from './survey-builder-list-category-criteria-form';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {IconPlus, IconTrash} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useSurveyBuilderListCategoryCard} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-category-card';
import {SurveyBuilderListDeleteModal} from './survey-builder-list-delete-modal';
import {useDisclosure} from '@mantine/hooks';
import {ISurveyBuilderListCategoryCardProps} from '@settings/_lib/models/survey-builder-list.interface';

export const SurveyBuilderListCategoryCard: React.FC<
	ISurveyBuilderListCategoryCardProps
> = ({categoryIndex, categoryName, onRemove}) => {
	const t = useTranslations('survey_builder_list');
	const [opened, {open, close}] = useDisclosure(false);
	const {
		criteriaFields,
		totalWeightSchema,
		categoryKey,
		handleAddCriteria,
		handleRemoveCriteria
	} = useSurveyBuilderListCategoryCard(categoryIndex);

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
					<GridCol span={{base: 12, md: 6, lg: 4}}>
						<Box>
							<KbInputsRenderer
								inputSchema={{
									...totalWeightSchema,
									name: `${categoryKey}.weight`
								}}
							/>
							<Text fz="sm" c={LAYOUT_COLORS.WARNING_COLOR}>
								{t('weight_description')}
							</Text>
						</Box>
					</GridCol>
					{criteriaFields.map((criteriaField, criteriaIndex) => {
						return (
							<SurveyBuilderListCategoryCriteriaForm
								key={criteriaField.id}
								categoryKey={categoryKey}
								criteriaIndex={criteriaIndex}
								canRemove={criteriaFields.length > 1}
								onRemove={() =>
									handleRemoveCriteria(criteriaIndex)
								}
							/>
						);
					})}
				</Grid>
				<Divider />
				<Box w={{base: '100%', md: 'fit-content'}}>
					<KbButton
						schema={{
							label: t('add_more'),
							variant: 'light',
							size: 'lg',
							leftSection: <IconPlus size={20} stroke={2} />
						}}
						onClick={handleAddCriteria}
					/>
				</Box>
			</Stack>
			<SurveyBuilderListDeleteModal
				opened={opened}
				onClose={close}
				onConfirm={() => {
					onRemove();
					close();
				}}
				message={t('remove_section_confirmation')}
			/>
		</KbListPrimaryCard>
	);
};

export default SurveyBuilderListCategoryCard;

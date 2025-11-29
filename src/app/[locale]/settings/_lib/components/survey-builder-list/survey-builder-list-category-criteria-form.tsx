import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {ActionIcon, Box, Divider, Grid, GridCol, Text} from '@mantine/core';
import React, {useMemo} from 'react';
import {getSurveyBuilderCategoryCriteriaSchema} from '@settings/_lib/utils/survey-builder-list.schema';
import {useTranslations} from 'next-intl';
import {IconTrash} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useSurveyBuilderListCriteriaForm} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-criteria-form';
import {ISurveyBuilderListCategoryCriteriaFormProps} from '@settings/_lib/models/survey-builder-list.interface';

export const SurveyBuilderListCategoryCriteriaForm: React.FC<
	ISurveyBuilderListCategoryCriteriaFormProps
> = ({categoryKey, criteriaIndex, canRemove, onRemove}) => {
	const t = useTranslations('survey_builder_list');
	const {showNameField, showWeightField, fieldNames} =
		useSurveyBuilderListCriteriaForm({
			categoryKey,
			criteriaIndex
		});

	const inputSchema = useMemo(
		() => getSurveyBuilderCategoryCriteriaSchema({t}),
		[t]
	);

	const criteriaSchema = {...inputSchema.children?.[1]} as InputSchema;
	const criteriaTypeSchema = {...criteriaSchema.children?.[2]} as InputSchema;
	const criteriaWeightSchema = {
		...criteriaSchema.children?.[1]
	} as InputSchema;
	const criteriaNameSchema = {...criteriaSchema.children?.[0]} as InputSchema;

	return (
		<>
			<GridCol>
				<Divider my="md" />
			</GridCol>
			{showNameField && (
				<GridCol>
					<Grid align="center">
						<GridCol span={{base: 12, md: 6}}>
							<KbInputsRenderer
								inputSchema={{
									...criteriaNameSchema,
									name: fieldNames.displayName
								}}
							/>
						</GridCol>
						<GridCol span={{base: 12, md: 6}} ta="end">
							{canRemove && (
								<ActionIcon
									variant="outline"
									c={LAYOUT_COLORS.DANGER_COLOR}
									color={LAYOUT_COLORS.DANGER_COLOR}
									onClick={onRemove}
									size="md"
									mt="sm"
								>
									<IconTrash />
								</ActionIcon>
							)}
						</GridCol>
					</Grid>
				</GridCol>
			)}
			{showWeightField && (
				<GridCol span={{base: 12, md: 3}}>
					<Box>
						<KbInputsRenderer
							inputSchema={{
								...criteriaWeightSchema,
								name: fieldNames.weight
							}}
						/>
						<Text fz="sm" c={LAYOUT_COLORS.WARNING_COLOR}>
							{t('inner_weights_should_equal_100')}
						</Text>
					</Box>
				</GridCol>
			)}
			{showNameField ? (
				<GridCol span={{base: 12, md: 3}}>
					<KbInputsRenderer
						inputSchema={{
							...criteriaTypeSchema,
							name: fieldNames.type
						}}
					/>
				</GridCol>
			) : (
				<GridCol span={12}>
					<Grid align="center">
						<GridCol span={{base: 12, md: 3}}>
							<KbInputsRenderer
								inputSchema={{
									...criteriaTypeSchema,
									name: fieldNames.type
								}}
							/>
						</GridCol>
						<GridCol span="auto" ta="end">
							{canRemove && (
								<ActionIcon
									variant="outline"
									c={LAYOUT_COLORS.DANGER_COLOR}
									color={LAYOUT_COLORS.DANGER_COLOR}
									onClick={onRemove}
									size="md"
									mt="sm"
								>
									<IconTrash />
								</ActionIcon>
							)}
						</GridCol>
					</Grid>
				</GridCol>
			)}
		</>
	);
};

export default SurveyBuilderListCategoryCriteriaForm;

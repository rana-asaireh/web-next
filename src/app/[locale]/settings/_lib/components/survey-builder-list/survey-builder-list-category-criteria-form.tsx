import React, {memo} from 'react';
import {Grid, ActionIcon, Stack} from '@mantine/core';
import {IconTrash} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ISurveyBuilderListCategoryCriteriaFormProps} from '@settings/_lib/models/survey-builder.interface';
import {useSurveyBuilderListCriteriaForm} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-criteria-form';
import {getSurveyBuilderCategoryCriteriaSchema} from '@settings/_lib/utils/survey-builder-list.schema';

export const SurveyBuilderListCategoryCriteriaForm: React.FC<ISurveyBuilderListCategoryCriteriaFormProps> = ({
	categoryKey,
	criteriaIndex,
	canRemove,
	removeIndex,
	onRemove
}) => {
	const t = useTranslations('survey_builder');

	const {showCriteriaNameField, showWeightField, fieldNames} = useSurveyBuilderListCriteriaForm({
		categoryKey,
		criteriaIndex
	});

	const criteriaSchemas = getSurveyBuilderCategoryCriteriaSchema({t, isRequired: true})?.children?.[1];

	const schemas = {
		name: {...criteriaSchemas?.children?.[0], name: fieldNames.displayName},
		weight: {...criteriaSchemas?.children?.[1], name: fieldNames.weight},
		type: {...criteriaSchemas?.children?.[2], name: fieldNames.type}
	};

	return (
		<Grid>
			<Grid.Col span={{base: 12, md: 10, lg: 8}}>
				<Stack gap="md">
					{showCriteriaNameField && <KbInputsRenderer inputSchema={schemas.name} />}
					<Grid>
						{showWeightField && (
							<Grid.Col span={{base: 12, md: 6}}>
								<KbInputsRenderer inputSchema={schemas.weight} />
							</Grid.Col>
						)}
						<Grid.Col span={{base: 12, md: 6}}>
							<KbInputsRenderer inputSchema={schemas.type} />
						</Grid.Col>
					</Grid>
				</Stack>
			</Grid.Col>

			{/* RIGHT SIDE – DELETE ACTION */}
			{canRemove && (
				<Grid.Col span={{base: 12, md: 2, lg: 4}} ta="end">
					<ActionIcon
						variant="outline"
						c={LAYOUT_COLORS.DANGER_COLOR}
						color={LAYOUT_COLORS.DANGER_COLOR}
						onClick={() => onRemove(removeIndex)}
						size="md"
						mt={showCriteriaNameField ? 'md' : 0}
					>
						<IconTrash />
					</ActionIcon>
				</Grid.Col>
			)}
		</Grid>
	);
};

export default memo(SurveyBuilderListCategoryCriteriaForm);

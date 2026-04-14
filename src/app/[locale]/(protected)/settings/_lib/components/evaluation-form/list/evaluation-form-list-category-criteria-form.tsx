import React, {memo} from 'react';
import {Grid, ActionIcon, Stack, Box} from '@mantine/core';
import {IconTrash} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IEvaluationFormListCategoryCriteriaFormProps} from '@settings/_lib/models/evaluation-form.interface';
import {useEvaluationFormListCriteriaForm} from '@settings/_lib/hooks/evaluation-form/use-evaluation-form-list-criteria-form';
import {getEvaluationFormCategoryCriteriaSchema} from '@settings/_lib/utils/evaluation-form-list.schema';

export const EvaluationFormListCategoryCriteriaForm: React.FC<IEvaluationFormListCategoryCriteriaFormProps> = ({
	categoryKey,
	criteriaIndex,
	canRemove,
	removeIndex,
	onRemove
}) => {
	const t = useTranslations('evaluation_form');

	const {showCriteriaNameField, showWeightField, fieldNames} = useEvaluationFormListCriteriaForm({
		categoryKey,
		criteriaIndex
	});

	const criteriaSchemas = getEvaluationFormCategoryCriteriaSchema({t, isRequired: true})?.children?.[1];

	const schemas = {
		name: {...criteriaSchemas?.children?.[0], name: fieldNames.displayName},
		weight: {...criteriaSchemas?.children?.[1], name: fieldNames.weight},
		type: {...criteriaSchemas?.children?.[2], name: fieldNames.type},
		optional: {...criteriaSchemas?.children?.[3], name: fieldNames.optional}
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
					<Box mt="sm">
						<KbInputsRenderer inputSchema={schemas.optional} />
					</Box>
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

export default memo(EvaluationFormListCategoryCriteriaForm);

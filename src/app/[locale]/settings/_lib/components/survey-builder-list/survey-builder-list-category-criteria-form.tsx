import React, {memo} from 'react';
import {ISurveyBuilderListCategoryCriteriaFormProps} from '@settings/_lib/models/survey-builder.interface';
import {ActionIcon, Grid} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconTrash} from '@tabler/icons-react';
import {useSurveyBuilderListCriteriaForm} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-criteria-form';
import {getSurveyBuilderCategoryCriteriaSchema} from '@settings/_lib/utils/survey-builder-list.schema';
import {useTranslations} from 'next-intl';

export const SurveyBuilderListCategoryCriteriaForm: React.FC<ISurveyBuilderListCategoryCriteriaFormProps> = ({
	categoryKey,
	criteriaIndex,
	canRemove,
	removeIndex,
	onRemove
}) => {
	const t = useTranslations('survey_builder');
	const {showNameField, showWeightField, fieldNames} = useSurveyBuilderListCriteriaForm({
		categoryKey,
		criteriaIndex
	});
	const criteriaSchemas = getSurveyBuilderCategoryCriteriaSchema({t, isRequired: true})?.children?.[1];
	const criteriaNameSchema = {...criteriaSchemas?.children?.[0], name: fieldNames.displayName};
	const criteriaWeightSchema = {...criteriaSchemas?.children?.[1], name: fieldNames.weight};
	const criteriaTypeSchema = {...criteriaSchemas?.children?.[2], name: fieldNames.type};

	const handleRemove = () => {
		onRemove(removeIndex);
	};

	return (
		<>
			{!showNameField ? null : (
				<Grid.Col>
					<Grid align="center">
						<Grid.Col span={{base: 12, sm: canRemove ? 11 : 12, md: 8}}>
							<KbInputsRenderer inputSchema={criteriaNameSchema} />
						</Grid.Col>
						{canRemove && (
							<Grid.Col ta="end" span={{base: 12, sm: 1, md: 4}}>
								<ActionIcon
									variant="outline"
									c={LAYOUT_COLORS.DANGER_COLOR}
									color={LAYOUT_COLORS.DANGER_COLOR}
									onClick={handleRemove}
									size="md"
									mt="sm"
								>
									<IconTrash />
								</ActionIcon>
							</Grid.Col>
						)}
					</Grid>
				</Grid.Col>
			)}
			{!showWeightField ? null : (
				<Grid.Col span={{base: 12, md: 4}}>
					<KbInputsRenderer inputSchema={criteriaWeightSchema} />
				</Grid.Col>
			)}

			{/*	When showNameField is true, Name component shows delete button */}
			{/* When showNameField is false (free question type), this component shows delete button */}
			{showNameField ? (
				<Grid.Col span={{base: 12, md: 4}}>
					<KbInputsRenderer inputSchema={criteriaTypeSchema} />
				</Grid.Col>
			) : (
				<Grid.Col span={12}>
					<Grid align="center">
						<Grid.Col span={{base: 12, sm: canRemove ? 11 : 12, md: 8}}>
							<KbInputsRenderer inputSchema={criteriaTypeSchema} />
						</Grid.Col>
						{canRemove && (
							<Grid.Col span={{base: 12, sm: 1, md: 4}} ta="end">
								<ActionIcon
									variant="outline"
									c={LAYOUT_COLORS.DANGER_COLOR}
									color={LAYOUT_COLORS.DANGER_COLOR}
									onClick={handleRemove}
									size="md"
									mt="sm"
								>
									<IconTrash />
								</ActionIcon>
							</Grid.Col>
						)}
					</Grid>
				</Grid.Col>
			)}
		</>
	);
};

export default memo(SurveyBuilderListCategoryCriteriaForm);

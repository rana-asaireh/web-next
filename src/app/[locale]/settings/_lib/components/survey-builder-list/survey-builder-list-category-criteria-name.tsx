import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {ActionIcon, Grid, GridCol} from '@mantine/core';
import React, {memo, useMemo} from 'react';
import {useTranslations} from 'next-intl';
import {IconTrash} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useSurveyBuilderListCriteriaForm} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-criteria-form';
import {ISurveyBuilderListCategoryCriteriaNameProps} from '@settings/_lib/models/survey-builder-list.interface';
import {getSurveyBuilderCategoryCriteriaSchema} from '@settings/_lib/utils/survey-builder-list.schema';

const SurveyBuilderListCategoryCriteriaName: React.FC<ISurveyBuilderListCategoryCriteriaNameProps> = ({
	categoryKey,
	criteriaIndex,
	canRemove,
	onRemove
}) => {
	const t = useTranslations('survey_builder');
	const {showNameField, fieldNames} = useSurveyBuilderListCriteriaForm({
		categoryKey,
		criteriaIndex
	});
	const criteriaNameSchema = useMemo(() => {
		const schema = getSurveyBuilderCategoryCriteriaSchema({t, isRequired: true});
		const criteriaSchema = schema.children?.[1];

		return {
			...criteriaSchema?.children?.[0],
			name: fieldNames.displayName
		} as InputSchema;
	}, [t, fieldNames.displayName]);

	return !showNameField ? null : (
		<GridCol>
			<Grid align="center">
				<GridCol span={{base: 12, md: 6}}>
					<KbInputsRenderer inputSchema={criteriaNameSchema} />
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
	);
};

export default memo(SurveyBuilderListCategoryCriteriaName);

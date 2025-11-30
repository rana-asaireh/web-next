import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {ActionIcon, Grid, GridCol} from '@mantine/core';
import React, {memo, useMemo} from 'react';
import {useTranslations} from 'next-intl';
import {IconTrash} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useSurveyBuilderListCriteriaForm} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-criteria-form';
import {ISurveyBuilderListCategoryCriteriaTypeProps} from '@settings/_lib/models/survey-builder-list.interface';
import {getSurveyBuilderCategoryCriteriaSchema} from '@settings/_lib/utils/survey-builder-list.schema';

const SurveyBuilderListCategoryCriteriaType: React.FC<
	ISurveyBuilderListCategoryCriteriaTypeProps
> = ({categoryKey, criteriaIndex, canRemove, onRemove}) => {
	const t = useTranslations('survey_builder_list');
	const {showNameField, fieldNames} = useSurveyBuilderListCriteriaForm({
		categoryKey,
		criteriaIndex
	});

	const criteriaTypeSchema = useMemo(() => {
		const schema = getSurveyBuilderCategoryCriteriaSchema({t});
		const criteriaSchema = schema.children?.[1];

		return {
			...criteriaSchema?.children?.[2],
			name: fieldNames.type
		} as InputSchema;
	}, [t, fieldNames.type]);

	// When showNameField is true, Name component shows delete button
	// When showNameField is false (free question type), this component shows delete button
	return showNameField ? (
		<GridCol span={{base: 12, md: 3}}>
			<KbInputsRenderer inputSchema={criteriaTypeSchema} />
		</GridCol>
	) : (
		<GridCol span={12}>
			<Grid align="center">
				<GridCol span={{base: 12, md: 3}}>
					<KbInputsRenderer inputSchema={criteriaTypeSchema} />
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
	);
};

export default memo(SurveyBuilderListCategoryCriteriaType);

import {ActionIcon, Grid, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getSurveyBuilderMarkingCriteriaSchema} from '../../utils/survey-builder-list.schema';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconTrash} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import {SurveyBuilderListDeleteModal} from './survey-builder-list-delete-modal';
import {ISurveyBuilderListMarkingCriteriaFormProps} from '@settings/_lib/models/survey-builder.interface';

const SurveyBuilderListMarkingCriteriaForm = ({
	markingCriteriaIndex,
	canRemove,
	onRemove,
	removeIndex
}: ISurveyBuilderListMarkingCriteriaFormProps): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const [opened, {open, close}] = useDisclosure(false);
	const markingCriteriaSchema = getSurveyBuilderMarkingCriteriaSchema({t})?.children;
	const inputSchemas = [
		{...markingCriteriaSchema?.[0], name: `survey_marking_criteria.${markingCriteriaIndex}.name`},
		{...markingCriteriaSchema?.[1], name: `survey_marking_criteria.${markingCriteriaIndex}.value`}
	];

	return (
		<Grid m={0} align="center">
			{inputSchemas.map((schema, index: number) => {
				return (
					<GridCol key={`${schema.name}-${index}`} span={{base: 12, sm: 4}}>
						<KbInputsRenderer inputSchema={schema} />
					</GridCol>
				);
			})}
			{canRemove && (
				<GridCol span={{base: 12, sm: 4}} ta="end">
					<ActionIcon
						variant="outline"
						c={LAYOUT_COLORS.DANGER_COLOR}
						color={LAYOUT_COLORS.DANGER_COLOR}
						onClick={open}
						size="md"
						mt="sm"
					>
						<IconTrash />
					</ActionIcon>
				</GridCol>
			)}
			<SurveyBuilderListDeleteModal
				opened={opened}
				onClose={close}
				onConfirm={() => {
					onRemove(removeIndex);
					close();
				}}
				message={t('remove_marking_criteria_message')}
			/>
		</Grid>
	);
};

export default memo(SurveyBuilderListMarkingCriteriaForm);

import {ActionIcon, Grid, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {useMemo} from 'react';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {getSurveyBuilderMarkingCriteriaSchema} from '../../utils/survey-builder-list.schema';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconTrash} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import {SurveyBuilderListDeleteModal} from './survey-builder-list-delete-modal';
import {ISurveyBuilderListMarkingCriteriaFormProps} from '@settings/_lib/models/survey-builder-list.interface';

const SurveyBuilderListMarkingCriteriaForm = ({
	markingCriteriaIndex,
	canRemove,
	onRemove
}: ISurveyBuilderListMarkingCriteriaFormProps): React.ReactElement => {
	const t = useTranslations('survey_builder_list');
	const [opened, {open, close}] = useDisclosure(false);

	const markingCriteriaSchema = useMemo(
		() => getSurveyBuilderMarkingCriteriaSchema({t}),
		[t]
	);

	const nameSchema = {
		...markingCriteriaSchema.children?.[0],
		name: `survey_marking_criteria.${markingCriteriaIndex}.name`
	} as InputSchema;
	const valueSchema = {
		...markingCriteriaSchema.children?.[1],
		name: `survey_marking_criteria.${markingCriteriaIndex}.value`
	} as InputSchema;

	return (
		<Grid m={0} align="center">
			<GridCol span={{base: 12, sm: 4}}>
				<KbInputsRenderer
					inputSchema={{
						...nameSchema
					}}
				/>
			</GridCol>
			<GridCol span={{base: 12, sm: 4}}>
				<KbInputsRenderer
					inputSchema={{
						...valueSchema
					}}
				/>
			</GridCol>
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
					onRemove();
					close();
				}}
				message={t('remove_marking_criteria_message')}
			/>
		</Grid>
	);
};

export default SurveyBuilderListMarkingCriteriaForm;

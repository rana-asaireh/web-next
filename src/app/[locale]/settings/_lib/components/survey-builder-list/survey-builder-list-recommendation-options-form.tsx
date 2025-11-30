import {ActionIcon, Grid, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo, useMemo} from 'react';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {getSurveyBuilderRecommendationOptionsSchema} from '@settings/_lib/utils/survey-builder-list.schema';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconTrash} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import {SurveyBuilderListDeleteModal} from './survey-builder-list-delete-modal';
import {ISurveyBuilderListRecommendationOptionsFormProps} from '@settings/_lib/models/survey-builder-list.interface';

const SurveyBuilderListRecommendationOptionsForm = ({
	recommendationOptionIndex,
	canRemove,
	removeIndex,
	onRemove
}: ISurveyBuilderListRecommendationOptionsFormProps): React.ReactElement => {
	const t = useTranslations('survey_builder_list');
	const [opened, {open, close}] = useDisclosure(false);

	const recommendationOptionsSchema = useMemo(
		() => getSurveyBuilderRecommendationOptionsSchema({t}),
		[t]
	);
	const nameSchema = useMemo(
		() =>
			({
				...recommendationOptionsSchema.children?.[0],
				name: `recommendation_options.${recommendationOptionIndex}.name`
			}) as InputSchema,
		[recommendationOptionsSchema, recommendationOptionIndex]
	);

	return (
		<Grid m={0} align="center">
			<GridCol span={{base: 12, sm: 8}}>
				<KbInputsRenderer inputSchema={nameSchema} />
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
					onRemove(removeIndex);
					close();
				}}
				message={t('remove_recommendation_option_confirmation')}
			/>
		</Grid>
	);
};

export default memo(SurveyBuilderListRecommendationOptionsForm);

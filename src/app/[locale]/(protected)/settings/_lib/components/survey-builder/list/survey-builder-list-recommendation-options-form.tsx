import {ActionIcon, Grid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getSurveyBuilderRecommendationOptionsSchema} from '@settings/_lib/utils/survey-builder-list.schema';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconTrash} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import {SurveyBuilderListCategoryDeleteModal} from './survey-builder-list-category-delete-modal';
import {ISurveyBuilderListRecommendationOptionsFormProps} from '@settings/_lib/models/survey-builder.interface';

const SurveyBuilderListRecommendationOptionsForm = ({
	recommendationOptionIndex,
	canRemove,
	removeIndex,
	onRemove
}: ISurveyBuilderListRecommendationOptionsFormProps): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const [opened, {open, close}] = useDisclosure(false);
	const nameSchema = {
		...getSurveyBuilderRecommendationOptionsSchema({t}).children?.[0],
		name: `recommendation_options.${recommendationOptionIndex}.name`
	};

	return (
		<Grid justify="space-between" m={0} align="center">
			<Grid.Col span={{base: 12, md: 4}}>
				<KbInputsRenderer inputSchema={nameSchema} />
			</Grid.Col>
			{canRemove && (
				<Grid.Col span={{base: 12, md: 4}} ta="end" style={{justifyContent: 'flex-end'}}>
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
				</Grid.Col>
			)}
			<SurveyBuilderListCategoryDeleteModal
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

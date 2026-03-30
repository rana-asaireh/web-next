import {ActionIcon, Grid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getEvaluationFormMarkingCriteriaSchema} from '@settings/_lib/utils/evaluation-form-list.schema';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconTrash} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import {EvaluationFormListCategoryDeleteModal} from './evaluation-form-list-category-delete-modal';
import {IEvaluationFormListMarkingCriteriaFormProps} from '@settings/_lib/models/evaluation-form.interface';

const EvaluationFormListMarkingCriteriaForm = ({
	markingCriteriaIndex,
	canRemove,
	onRemove,
	removeIndex
}: IEvaluationFormListMarkingCriteriaFormProps): React.ReactElement => {
	const t = useTranslations('evaluation_form');
	const [opened, {open, close}] = useDisclosure(false);
	const markingCriteriaSchema = getEvaluationFormMarkingCriteriaSchema({t})?.children;
	const inputSchemas = [
		{...markingCriteriaSchema?.[0], name: `evaluation_marking_criteria.${markingCriteriaIndex}.name`},
		{...markingCriteriaSchema?.[1], name: `evaluation_marking_criteria.${markingCriteriaIndex}.value`}
	];

	return (
		<Grid m={0} align="center">
			{inputSchemas.map((schema, index: number) => {
				return (
					<Grid.Col key={`${schema.name}-${index}`} span={{base: 12, sm: 4}}>
						<KbInputsRenderer inputSchema={schema} />
					</Grid.Col>
				);
			})}
			{canRemove && (
				<Grid.Col span={{base: 12, sm: 4}} ta="end">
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
			<EvaluationFormListCategoryDeleteModal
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

export default memo(EvaluationFormListMarkingCriteriaForm);

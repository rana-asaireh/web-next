import React, {ReactNode, memo} from 'react';
import {ActionIcon, Grid} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconTrash} from '@tabler/icons-react';
import {IAssessmentBuilderSingleChoiceItemProps} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';
import {useAssessmentBuilderSingleChoiceItem} from '@settings/_lib/hooks/assessment-builder/use-assessment-builder-single-choice-item';

const AssessmentBuilderSingleChoiceItem = ({
	field,
	fieldPrefix,
	showRemoveButton,
	onRemove,
	fieldIndex
}: IAssessmentBuilderSingleChoiceItemProps): ReactNode => {
	const {choiceOptionLabelSchema, choiceOptionWithCheckBoxSchema, optionInputName, isCorrectAnswerInputName} =
		useAssessmentBuilderSingleChoiceItem({fieldPrefix, fieldIndex});

	return (
		<Grid key={field.id} align="flex-start" gutter="sm">
			<Grid.Col span="auto">
				<KbInputsRenderer
					inputSchema={{
						...choiceOptionLabelSchema,
						name: optionInputName
					}}
				/>
			</Grid.Col>
			{showRemoveButton && (
				<Grid.Col span="content">
					<ActionIcon
						variant="outline"
						c={LAYOUT_COLORS.DANGER_COLOR}
						color={LAYOUT_COLORS.DANGER_COLOR}
						onClick={() => onRemove()}
						size="md"
					>
						<IconTrash />
					</ActionIcon>
				</Grid.Col>
			)}
			<Grid.Col span={12}>
				<KbInputsRenderer
					inputSchema={{
						...choiceOptionWithCheckBoxSchema,
						name: isCorrectAnswerInputName
					}}
				/>
			</Grid.Col>
		</Grid>
	);
};

export default memo(AssessmentBuilderSingleChoiceItem);

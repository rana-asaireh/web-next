import React, {ReactNode, memo} from 'react';
import {Controller, useFormContext} from 'react-hook-form';
import {ActionIcon, Grid, GridCol} from '@mantine/core';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconTrash} from '@tabler/icons-react';
import {IInputBuilderChoicesItemProps} from '@settings/_lib/models/input-builder/input-builder.interface';
import {getChoicesListSchema} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {useTranslations} from 'next-intl';

const InputBuilderChoicesItem = ({
	field,
	fieldPrefix,
	showRemoveButton,
	onRemove
}: IInputBuilderChoicesItemProps): ReactNode => {
	const t = useTranslations('input_builder');
	const choicesSchema = getChoicesListSchema({t});
	const {children} = choicesSchema;
	const choiceOptionLabelSchema = {...children?.[0]} as InputSchema;
	const choiceOptionWithCommentSchema = {...children?.[1]} as InputSchema;
	const {control} = useFormContext();
	const optionInputName = `${fieldPrefix}.option`;
	const withCommentInputName = `${fieldPrefix}.with_comment`;

	return (
		<Controller
			key={field.id}
			name={fieldPrefix}
			control={control}
			defaultValue={field}
			render={() => (
				<Grid key={field.id} align="flex-start" gutter="sm">
					<GridCol span="auto">
						<KbInputsRenderer
							inputSchema={{
								...choiceOptionLabelSchema,
								name: optionInputName
							}}
						/>
					</GridCol>
					{showRemoveButton && (
						<GridCol span="content">
							<ActionIcon
								variant="outline"
								c={LAYOUT_COLORS.DANGER_COLOR}
								color={LAYOUT_COLORS.DANGER_COLOR}
								onClick={() => onRemove()}
								size="md"
							>
								<IconTrash />
							</ActionIcon>
						</GridCol>
					)}
					<GridCol span={12}>
						<KbInputsRenderer
							inputSchema={{
								...choiceOptionWithCommentSchema,
								name: withCommentInputName
							}}
						/>
					</GridCol>
				</Grid>
			)}
		/>
	);
};

// Memoize based on field id and other relevant props
export default memo(InputBuilderChoicesItem);

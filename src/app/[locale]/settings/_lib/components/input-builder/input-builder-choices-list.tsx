import React, {ReactNode} from 'react';
import {useFieldArray, useFormContext} from 'react-hook-form';
import {
	getChoicesListSchema,
	getInputSchema
} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {useTranslations} from 'next-intl';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ActionIcon, Box, Grid, GridCol, Stack, Title} from '@mantine/core';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconTrash} from '@tabler/icons-react';

const InputBuilderChoicesList = (): ReactNode => {
	const t = useTranslations('input_builder');
	const {control} = useFormContext();
	const choicesSchema = getChoicesListSchema({t});
	const {children} = choicesSchema;
	const verticalSchema = getInputSchema({
		name: 'vertical',
		label: t('vertical'),
		inputType: INPUT_TYPE.SWITCH
	});
	const {fields, append, remove} = useFieldArray({
		control,
		name: 'choicesList'
	});

	return (
		<Stack>
			<Title order={6}>{t('choices_list')}</Title>
			<KbInputsRenderer inputSchema={verticalSchema} />
			<Stack gap="lg">
				{fields.map((field, index) => {
					const labelInputName = `choicesList.${index}.label`;
					const withCommentInputName = `choicesList.${index}.withComment`;

					return (
						<Grid key={field.id} align="center" gutter="sm">
							<GridCol span="auto">
								<KbInputsRenderer
									inputSchema={{
										...children?.[0],
										name: labelInputName
									}}
								/>
							</GridCol>
							<GridCol span="content">
								<ActionIcon
									variant="outline"
									c={LAYOUT_COLORS.DANGER_COLOR}
									color={LAYOUT_COLORS.DANGER_COLOR}
									onClick={() => {
										remove(index);
									}}
									size="md"
								>
									<IconTrash />
								</ActionIcon>
							</GridCol>
							<GridCol span={12}>
								<KbInputsRenderer
									inputSchema={{
										...children?.[1],
										name: withCommentInputName
									}}
								/>
							</GridCol>
						</Grid>
					);
				})}
			</Stack>
			<Box mt="lg">
				<KbButton
					onClick={() => append({label: '', withComment: false})}
					schema={{
						label: t('insert_choice'),
						fullWidth: false,
						variant: 'outline'
					}}
				/>
			</Box>
		</Stack>
	);
};

export default InputBuilderChoicesList;

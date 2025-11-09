import React, {ReactNode, useEffect} from 'react';
import {useFieldArray, useFormContext} from 'react-hook-form';
import {
	getChoicesListSchema,
	getVerticalSchema
} from '@settings/_lib/utils/input-builder-schema';
import {useTranslations} from 'next-intl';
import {ActionIcon, Box, Grid, GridCol, Stack, Title} from '@mantine/core';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconTrash} from '@tabler/icons-react';
import {IInputBuilderBaseComponentProps} from '@settings/_lib/models/input-builder/input-builder.interface';
import {getPrefixedFieldName} from '@settings/_lib/utils/question-builder-schema';

const InputBuilderChoicesList = ({
	fieldNamePrefix
}: IInputBuilderBaseComponentProps): ReactNode => {
	const t = useTranslations('input_builder');
	const {control} = useFormContext();
	const choicesSchema = getChoicesListSchema({t});
	const {children} = choicesSchema;
	const choiceOptionLabelSchema = {...children?.[0]};
	const choiceOptionWithCommentSchema = {...children?.[1]};
	const prefixedFieldName = getPrefixedFieldName('options', fieldNamePrefix);
	const verticalSchema = getVerticalSchema({t, fieldNamePrefix});
	const {fields, append, remove} = useFieldArray({
		control,
		name: prefixedFieldName
	});

	// if theres no default from API, append one empty choice by default
	useEffect(() => {
		if (fields.length === 0) {
			append({option: '', with_comment: false});
		}
	}, [append, fields.length]);

	return (
		<Stack>
			<Title order={6}>{t('choices_list')}</Title>
			<KbInputsRenderer inputSchema={verticalSchema} />
			<Stack gap="lg">
				{fields.map((field, index) => {
					const optionInputName = `${prefixedFieldName}.${index}.option`;
					const withCommentInputName = `${prefixedFieldName}.${index}.with_comment`;

					return (
						<Grid key={field.id} align="flex-start" gutter="sm">
							<GridCol span="auto">
								<KbInputsRenderer
									inputSchema={{
										...choiceOptionLabelSchema,
										name: optionInputName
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
										...choiceOptionWithCommentSchema,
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
					onClick={() => append({option: '', with_comment: false})}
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

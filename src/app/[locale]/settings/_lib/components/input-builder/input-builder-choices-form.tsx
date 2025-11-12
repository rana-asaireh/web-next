import React, {memo, ReactNode, useEffect} from 'react';
import {useFieldArray, useFormContext} from 'react-hook-form';
import {
	getChoicesListSchema,
	getVerticalSchema
} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {useTranslations} from 'next-intl';
import {Box, InputError, Stack, Title} from '@mantine/core';
import {InputSchema, KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {IInputBuilderBaseComponentProps} from '@settings/_lib/models/input-builder/input-builder.interface';
import {getPrefixedFieldName} from '@settings/_lib/utils/input-builder/input-builder.utils';
import InputBuilderChoicesList from './input-builder-choices-list';

const InputBuilderChoicesForm = ({
	fieldNamePrefix
}: IInputBuilderBaseComponentProps): ReactNode => {
	const t = useTranslations('input_builder');
	const {control} = useFormContext();
	const choicesSchema = getChoicesListSchema({t});
	const {children} = choicesSchema;
	const choiceOptionLabelSchema = {...children?.[0]} as InputSchema;
	const choiceOptionWithCommentSchema = {...children?.[1]} as InputSchema;
	const prefixedFieldName = getPrefixedFieldName('options', fieldNamePrefix);
	const verticalSchema = getVerticalSchema({t, fieldNamePrefix});
	const {fields, append, remove} = useFieldArray({
		control,
		name: prefixedFieldName
	});

	// Ensure at least one choice exists by default
	useEffect(() => {
		if (fields.length === 0) {
			append({option: '', with_comment: false});
		}
	}, [append, fields.length]);

	return (
		<Stack>
			<Title c="black" order={6}>
				{t('choices_list')}
			</Title>
			<KbInputsRenderer inputSchema={verticalSchema} />
			<InputBuilderChoicesList
				fields={fields}
				prefixedFieldName={prefixedFieldName}
				choiceOptionLabelSchema={choiceOptionLabelSchema}
				choiceOptionWithCommentSchema={choiceOptionWithCommentSchema}
				remove={remove}
			/>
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
			<InputError id={prefixedFieldName}></InputError>
		</Stack>
	);
};

export default memo(InputBuilderChoicesForm);

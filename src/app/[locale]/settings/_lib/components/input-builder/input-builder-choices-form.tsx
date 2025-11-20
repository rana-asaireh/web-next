import React, {memo, ReactNode, useEffect} from 'react';
import {useFieldArray, useFormContext, useWatch} from 'react-hook-form';
import {getVerticalSchema} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {useTranslations} from 'next-intl';
import {Box, InputError, Stack, Title} from '@mantine/core';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {IInputBuilderBaseComponentProps} from '@settings/_lib/models/input-builder/input-builder.interface';
import {getPrefixedFieldName} from '@settings/_lib/utils/input-builder/input-builder.utils';
import InputBuilderChoicesList from './input-builder-choices-list';
import {InputBuilderTypes} from '@settings/_lib/constants/input-builder/input-builder.constants';

const InputBuilderChoicesForm = ({
	fieldNamePrefix
}: IInputBuilderBaseComponentProps): ReactNode => {
	const t = useTranslations('input_builder');
	const {control} = useFormContext();
	const prefixedFieldName = getPrefixedFieldName('options', fieldNamePrefix);
	const verticalSchema = getVerticalSchema({t, fieldNamePrefix});
	const typeInputFieldName = getPrefixedFieldName('type', fieldNamePrefix);
	const {fields, append, remove} = useFieldArray({
		control,
		name: prefixedFieldName
	});
	const typeValue = useWatch({
		control,
		name: typeInputFieldName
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
			{[
				InputBuilderTypes.MULTIPLE_CHOICES,
				InputBuilderTypes.SINGLE_CHOICES
			].includes(typeValue) && (
				<KbInputsRenderer inputSchema={verticalSchema} />
			)}
			<InputBuilderChoicesList
				fields={fields}
				prefixedFieldName={prefixedFieldName}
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

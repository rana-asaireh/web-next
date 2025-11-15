import React, {ReactNode, useEffect} from 'react';
import {
	getIsBirthDateSchema,
	getMaxDateSchema,
	getMinDateSchema,
	getMinimumAgeSchema
} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useFormContext, useWatch} from 'react-hook-form';
import {IInputBuilderBaseComponentProps} from '@settings/_lib/models/input-builder/input-builder.interface';
import {Stack} from '@mantine/core';
import {getPrefixedFieldName} from '@settings/_lib/utils/input-builder/input-builder.utils';

const InputBuilderValidationDate = ({
	fieldNamePrefix
}: IInputBuilderBaseComponentProps): ReactNode => {
	const t = useTranslations('input_builder');
	const {control, setValue} = useFormContext();
	const birthDateSchema = getIsBirthDateSchema({t, fieldNamePrefix});
	const minAgeSchema = getMinDateSchema({t, fieldNamePrefix});
	const maxAgeSchema = getMaxDateSchema({t, fieldNamePrefix});
	const minimumAgeSchema = getMinimumAgeSchema({t, fieldNamePrefix});
	const customHintKey = getPrefixedFieldName(
		'config.custom_hint',
		fieldNamePrefix
	);
	const customHintVariablesKey = getPrefixedFieldName(
		'config.custom_hint_variable',
		fieldNamePrefix
	);

	const isBirthDate = useWatch({
		control,
		name: birthDateSchema.name
	});

	const minAgeValue = useWatch({
		control,
		name: minimumAgeSchema.name
	});

	/**
	 * Conditionally attach hidden payload fields
	 * custom_hint & custom_hint_variable
	 */
	useEffect(() => {
		if (isBirthDate) {
			// add to payload
			setValue(customHintKey, 'fields_list.hint.minimum_age_is');
			setValue(customHintVariablesKey, minAgeValue || null);
		} else {
			// remove from payload
			setValue(customHintKey, undefined);
			setValue(customHintVariablesKey, undefined);
		}
	}, [isBirthDate, minAgeValue]);

	return (
		<Stack gap="sm">
			<KbInputsRenderer inputSchema={birthDateSchema} />
			{isBirthDate ? (
				<>
					<KbInputsRenderer inputSchema={minimumAgeSchema} />
				</>
			) : (
				<Stack gap="sm">
					<KbInputsRenderer inputSchema={minAgeSchema} />
					<KbInputsRenderer inputSchema={maxAgeSchema} />
				</Stack>
			)}
		</Stack>
	);
};

export default InputBuilderValidationDate;

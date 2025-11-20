import React, {ReactNode} from 'react';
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

const InputBuilderValidationDate = ({
	fieldNamePrefix
}: IInputBuilderBaseComponentProps): ReactNode => {
	const t = useTranslations('input_builder');
	const {control} = useFormContext();
	const birthDateSchema = getIsBirthDateSchema({t, fieldNamePrefix});
	const minAgeSchema = getMinDateSchema({t, fieldNamePrefix});
	const maxAgeSchema = getMaxDateSchema({t, fieldNamePrefix});
	const minimumAgeSchema = getMinimumAgeSchema({t, fieldNamePrefix});

	const isBirthDate = useWatch({
		control,
		name: birthDateSchema.name
	});

	return (
		<Stack gap="sm">
			<KbInputsRenderer inputSchema={birthDateSchema} />
			{isBirthDate ? (
				<KbInputsRenderer inputSchema={minimumAgeSchema} />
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

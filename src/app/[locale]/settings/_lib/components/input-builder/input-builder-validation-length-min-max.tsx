import React, {memo, ReactNode, useEffect} from 'react';
import {
	getMinMaxLengthSchema,
	getSliderInputSchema
} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useFormContext, useWatch} from 'react-hook-form';
import {Stack} from '@mantine/core';
import {IInputBuilderBaseComponentProps} from '@settings/_lib/models/input-builder/input-builder.interface';
import {getPrefixedFieldName} from '@settings/_lib/utils/input-builder/input-builder.utils';

const InputBuilderValidationLengthMinMax = ({
	fieldNamePrefix
}: IInputBuilderBaseComponentProps): ReactNode => {
	const t = useTranslations('input_builder');
	const {control, setValue} = useFormContext();
	const lengthMinMaxSchema = getMinMaxLengthSchema({t, fieldNamePrefix});
	const sliderSchema = getSliderInputSchema({t, fieldNamePrefix});
	const lengthMinMax = useWatch({
		control,
		name: lengthMinMaxSchema.name
	});

	const selectedTypeValue = useWatch({
		control,
		name: getPrefixedFieldName('type', fieldNamePrefix)
	});

	useEffect(() => {
		if (selectedTypeValue) {
			setValue(lengthMinMaxSchema.name, false);
		}
	}, [selectedTypeValue]);

	return (
		<Stack>
			<KbInputsRenderer inputSchema={lengthMinMaxSchema} />
			{lengthMinMax && <KbInputsRenderer inputSchema={sliderSchema} />}
		</Stack>
	);
};

export default memo(InputBuilderValidationLengthMinMax);

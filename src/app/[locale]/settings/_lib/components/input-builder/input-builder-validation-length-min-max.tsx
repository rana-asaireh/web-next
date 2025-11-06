import React, {ReactNode} from 'react';
import {
	getMinMaxLengthSchema,
	getSliderInputSchema
} from '@settings/_lib/utils/input-builder-schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useFormContext} from 'react-hook-form';
import {Stack} from '@mantine/core';

const InputBuilderValidationLengthMinMax = (): ReactNode => {
	const t = useTranslations('input_builder');
	const lengthMinMaxSchema = getMinMaxLengthSchema({t});
	const sliderSchema = getSliderInputSchema({t});
	const {watch} = useFormContext();
	const lengthMinMax = watch('lengthMinMax');

	return (
		<Stack>
			<KbInputsRenderer inputSchema={lengthMinMaxSchema} />
			{lengthMinMax && <KbInputsRenderer inputSchema={sliderSchema} />}
		</Stack>
	);
};

export default InputBuilderValidationLengthMinMax;

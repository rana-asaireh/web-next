import React, {ReactNode} from 'react';
import {getInputSchema} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useFormContext} from 'react-hook-form';
import {INPUT_TYPE} from '@bloovo/web-core/constants';

const InputBuilderValidationLengthMinMax = (): ReactNode => {
	const t = useTranslations('input_builder');
	const lengthMinMaxSchema = getInputSchema({
		label: t('length_min_max'),
		name: 'lengthMinMax',
		inputType: INPUT_TYPE.SWITCH
	});
	const sliderSchema = getInputSchema({
		label: '',
		name: 'length_min_max',
		inputType: INPUT_TYPE.RANGE_SLIDER
	});
	const {watch} = useFormContext();
	const lengthMinMax = watch('lengthMinMax');

	return (
		<>
			<KbInputsRenderer inputSchema={lengthMinMaxSchema} />
			{lengthMinMax && <KbInputsRenderer inputSchema={sliderSchema} />}
		</>
	);
};

export default InputBuilderValidationLengthMinMax;

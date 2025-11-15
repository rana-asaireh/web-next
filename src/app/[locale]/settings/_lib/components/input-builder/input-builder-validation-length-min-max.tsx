import React, {memo, ReactNode, useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {useFormContext, useWatch} from 'react-hook-form';
import {Stack} from '@mantine/core';
import {useDebouncedCallback} from '@mantine/hooks';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {DEBOUNCE_TIME_VALUE} from '@bloovo/web-core/constants';
import {
	getMinMaxLengthSchema,
	getSliderInputSchema
} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {getPrefixedFieldName} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {IInputBuilderBaseComponentProps} from '@settings/_lib/models/input-builder/input-builder.interface';

const InputBuilderValidationLengthMinMax = ({
	fieldNamePrefix
}: IInputBuilderBaseComponentProps): ReactNode => {
	const t = useTranslations('input_builder');
	const {control, setValue, getValues} = useFormContext();
	const lengthMinMaxSchema = getMinMaxLengthSchema({t, fieldNamePrefix});
	const sliderSchema = getSliderInputSchema({t, fieldNamePrefix});
	const minInputName = getPrefixedFieldName(
		'validations.min',
		fieldNamePrefix
	);
	const maxInputName = getPrefixedFieldName(
		'validations.max',
		fieldNamePrefix
	);
	const minMaxSliderInputName = getPrefixedFieldName(
		'validations.lengthMinMaxSlider',
		fieldNamePrefix
	);
	const lengthMinMax = useWatch({control, name: lengthMinMaxSchema.name});
	const lengthMinMaxSlider = useWatch({
		control,
		name: minMaxSliderInputName,
		compute: (value) => {
			if (!lengthMinMax) return;
			if (!value) {
				return [0, 1000];
			}

			return value;
		}
	});

	// Debounced resetter for min/max
	const resetMinMax = useDebouncedCallback(() => {
		setValue(minInputName, undefined);
		setValue(maxInputName, undefined);
	}, DEBOUNCE_TIME_VALUE);

	// Debounced setter for min/max
	const updateMinMax = useDebouncedCallback(() => {
		const [min, max] = lengthMinMaxSlider;
		setValue(minInputName, min);
		setValue(maxInputName, max);
	}, DEBOUNCE_TIME_VALUE);

	//Trigger debounced update when slider changes
	useEffect(() => {
		// Only set min/max if slider has values
		if (lengthMinMax) {
			updateMinMax();
		} else if (!lengthMinMax) {
			// Clear min/max only if slider is not used
			resetMinMax();
		}
	}, [lengthMinMaxSlider, lengthMinMax]);

	// this useEffect runs once on mount to sync initial values
	// because in API payload,  it returns min/max
	// but in form, we use lengthMinMaxSliderwhich is value is [min, max]
	// so we need to set lengthMinMax and lengthMinMaxSlider based on min/max
	useEffect(() => {
		const minValue = getValues(minInputName);
		const maxValue = getValues(maxInputName);
		// no need to set again if there's already a value in lengthMinMax
		if (lengthMinMax) return;
		if (maxValue) {
			setValue(lengthMinMaxSchema.name, true);
			setValue(minMaxSliderInputName, [minValue, maxValue]);
		} else {
			setValue(lengthMinMaxSchema.name, false);
			setValue(minMaxSliderInputName, undefined);
		}
	}, []);

	return (
		<Stack>
			<KbInputsRenderer inputSchema={lengthMinMaxSchema} />
			{lengthMinMax && <KbInputsRenderer inputSchema={sliderSchema} />}
		</Stack>
	);
};

export default memo(InputBuilderValidationLengthMinMax);

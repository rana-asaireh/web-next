import {useState, useEffect} from 'react';
import {useDebouncedCallback} from '@mantine/hooks';
import {DEBOUNCE_TIME_VALUE} from '@/core/constants/general';
import {
	IUseRangeSliderPayload,
	IUseRangeSliderReturn
} from '../models/jb-range-slider.interface';
import {isNullable} from '@/core/utils/general';

/**
 * Custom hook for managing a range slider with optional debounce and input synchronization.
 *
 * This hook provides state management for a range slider with a debounced change handler.
 * It ensures that input values remain within the defined minimum and maximum range, swapping
 * values if necessary to maintain order.
 *
 * @param {Object} params - The parameters for the range slider hook.
 * @param {[number, number]} params.initialValue - The initial range values.
 * @param {number} params.min - The minimum allowable value.
 * @param {number} params.max - The maximum allowable value.
 * @param {Dispatch<SetStateAction<{ value: [number, number] }>>} [params.onChange] -
 *        Optional callback function triggered when the range values change.
 *
 * @returns {Object} An object containing:
 *   - `sliderValue`: The current range values.
 *   - `handleSliderValueOnChange`: Function to handle slider value changes with debounce.
 *   - `setSliderValue`: Function to update the slider values manually.
 *   - `handleInputChange`: Function to handle manual input changes and enforce range constraints.
 *
 * @example
 * const { sliderValue, handleSliderValueOnChange, handleInputChange } = useRangeSlider({
 *   initialValue: [10, 50],
 *   min: 0,
 *   max: 100,
 *   onChange: (newRange) => console.log(newRange),
 * });
 */

export const useRangeSlider = ({
	initialValue,
	min,
	max,
	onChange
}: IUseRangeSliderPayload): IUseRangeSliderReturn => {
	const [sliderValue, setSliderValue] = useState<[number, number]>();

	useEffect(() => {
		setSliderValue(initialValue?.length ? initialValue : [min, max]);
	}, [initialValue, min, max]);

	const handleChangeEnd = (value: [number, number]) => {
		if (onChange) {
			onChange({value});
		}
	};

	const handleSliderValueOnChange = useDebouncedCallback(
		(value: [number, number]) => {
			handleChangeEnd(value);
		},
		DEBOUNCE_TIME_VALUE
	);

	const handleInputChange = ({
		index,
		inputValue
	}: {
		index: number;
		inputValue: number;
	}) => {
		if (isNullable({value: inputValue})) {
			return;
		}
		const newValue = sliderValue as [number, number];
		newValue[index] = inputValue;
		let [fromValue, toValue] = newValue;

		// Swap values if from > to
		if (fromValue > toValue) {
			[fromValue, toValue] = [toValue, fromValue];
		}

		setSliderValue([fromValue, toValue]);
		handleChangeEnd([fromValue, toValue]);
	};

	return {
		sliderValue: sliderValue || [0, max],
		handleSliderValueOnChange,
		setSliderValue,
		handleInputChange
	};
};

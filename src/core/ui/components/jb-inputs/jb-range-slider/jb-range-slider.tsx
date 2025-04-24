'use client';

import React from 'react';
import {RangeSlider, Group, Box, Stack} from '@mantine/core';
import {IJbRangeSlider} from './models/jb-range-slider.interface';
import {useRangeSlider} from './hooks/use-range-slider';
import JbNumber from '../jb-number/jb-number';

const JbRangeSlider: React.FC<{
	schema: IJbRangeSlider;
	value: [number, number];
	onChange?: React.Dispatch<React.SetStateAction<{value: [number, number]}>>;
}> = ({schema, value, onChange}) => {
	const {
		min = 0,
		max = 100,
		step = 1,
		size = 'md',
		color,
		marks,
		labelAlwaysOn,
		thumbChildren,
		radius,
		showLabelOnHover,
		disabled,
		showRangeNumberInput = false,
		minRange = 1
	} = schema;

	const {
		sliderValue,
		setSliderValue,
		handleSliderValueOnChange,
		handleInputChange
	} = useRangeSlider({
		initialValue: value,
		min,
		max,
		onChange
	});

	return (
		<Stack>
			<RangeSlider
				value={sliderValue}
				min={min}
				max={max}
				step={step}
				size={size}
				color={color}
				marks={marks}
				labelAlwaysOn={labelAlwaysOn}
				thumbChildren={thumbChildren}
				radius={radius}
				disabled={disabled}
				showLabelOnHover={showLabelOnHover}
				minRange={minRange}
				onChange={setSliderValue}
				onChangeEnd={handleSliderValueOnChange}
			/>
			{showRangeNumberInput && (
				<Group justify="space-between">
					{[0, 1].map((index) => (
						<Box w={50} key={index}>
							<JbNumber
								schema={{
									name: index ? 'to' : 'from',
									min,
									max,
									step,
									disabled,
									hideControls: true,
									placeholder: index ? `${max}` : `${min}`,
									isContentCentered: true,
									isDebounced: true
								}}
								value={sliderValue?.[index]}
								onChange={(val) => {
									handleInputChange({
										index: index,
										inputValue: (val as {value: number})
											.value
									});
								}}
							/>
						</Box>
					))}
				</Group>
			)}
		</Stack>
	);
};

export default JbRangeSlider;

import {IInputBase} from '@core/ui/components/models/input-base.interface';
import {RangeSliderValue} from '@mantine/core';
import {Dispatch, SetStateAction} from 'react';

export interface IJbRangeSlider extends IInputBase<RangeSliderValue> {
	value?: RangeSliderValue;
	min?: number;
	max?: number;
	step?: number;
	color?: string;
	marks?: {value: number; label: string}[];
	labelAlwaysOn?: boolean;
	thumbChildren?: React.ReactNode;
	showLabelOnHover?: boolean;
	showRangeNumberInput?: boolean;
	minRange?: number;
}
export interface IUseRangeSliderReturn {
	sliderValue: [number, number];
	handleSliderValueOnChange: (value: [number, number]) => void;
	setSliderValue: React.Dispatch<
		React.SetStateAction<[number, number] | undefined>
	>;
	handleInputChange: (params: {index: number; inputValue: number}) => void;
}
export interface IUseRangeSliderPayload {
	initialValue: [number, number];
	min: number;
	max: number;
	onChange?: Dispatch<SetStateAction<{value: [number, number]}>>;
}

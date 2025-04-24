import {IJbCheckbox} from '@/core/ui/components/jb-inputs/jb-checkbox/models/jb-checkbox.interface';
import {IJbNumberInput} from '@/core/ui/components/jb-inputs/jb-number/models/jb-number-input.interface';
import {IJbRadio} from '@/core/ui/components/jb-inputs/jb-radio/models/jb-radio.interface';
import {IJbTextAreaInput} from '@/core/ui/components/jb-inputs/jb-text-area/models/jb-text-area.interface';
import {IJbTextInput} from '@/core/ui/components/jb-inputs/jb-text/models/jb-text-input.interface';
import {IJbSwitch} from '@/core/ui/components/jb-inputs/jb-switch/models/jb-switch.interface';
import {IJbRangeSlider} from '@/core/ui/components/jb-inputs/jb-range-slider/models/jb-range-slider.interface';
import {IJbSelect} from '@/core/ui/components/jb-inputs/jb-select/models/jb-select.interface';
import {IJbFileUpload} from '@/core/ui/components/jb-inputs/jb-file-input/models/jb-file.interface';
import {IJbDatePickerInput} from '@/core/ui/components/jb-inputs/jb-date-picker/models/jb-date-picker.interface';
import {IJbTimePickerInput} from '@/core/ui/components/jb-inputs/jb-time-picker/models/jb-time-picker.interface';
import {DateValue, DatesRangeValue} from '@mantine/dates';
import {IJbPasswordInput} from '@/core/ui/components/jb-inputs/jb-password/models/jb-password.interface';
import {IJbPrimaryFiltersSchema} from '@/core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
import {IJbEditor} from '@/core/ui/components/jb-inputs/jb-editor/models/jb-editor.interface';
import React from 'react';

export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type InputType =
	| 'text'
	| 'text-area'
	| 'checkbox'
	| 'radio'
	| 'number'
	| 'password'
	| 'switch'
	| 'range-slider'
	| 'select'
	| 'lookup'
	| 'file-upload'
	| 'date'
	| 'time'
	| 'phone'
	| 'url'
	| 'text-editor'
	| 'composite'
	| 'simple-calendar'
	| 'segmented-control';
export type FlexDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse';

export type InputSchema =
	| InputSchemaWithoutPrimaryFilter
	| IJbPrimaryFiltersSchema;

export type InputSchemaWithoutPrimaryFilter =
	| IJbTextInput
	| IJbTextAreaInput
	| IJbCheckbox
	| IJbRadio
	| IJbNumberInput
	| IJbPasswordInput
	| IJbSwitch
	| IJbRangeSlider
	| IJbSelect
	| IJbFileUpload
	| IJbDatePickerInput
	| IJbTimePickerInput
	| IJbEditor;
export type InputComponentProps = {
	schema: InputSchema;
	onChange: React.Dispatch<{value: ValuesTypes}>;
	onChangeEnd?: React.Dispatch<
		React.SetStateAction<{value: [number, number]}>
	>;
	onBlur?: React.Dispatch<{value: ValuesTypes}>;
	value: ValuesTypes;
	onSearch?: React.Dispatch<React.SetStateAction<string>>;
	onFileUploadStart?: ({key}: {key: string}) => void;
	onFileUploadEnd?: ({key}: {key: string}) => void;
	onClick?: () => void;
	onValueMissingFromOptions?: (newValue: string) => Promise<void>;
	onFileDeleted?: ({fileId}: {fileId: string}) => void;
};

export type ValuesTypes =
	| string
	| string[]
	| number
	| [number, number]
	| boolean
	| File
	| File[]
	| DatesRangeValue
	| DateValue
	| Date[]
	| Date;

export type Direction = 'ltr' | 'rtl';

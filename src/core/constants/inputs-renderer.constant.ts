import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {InputComponentProps} from '@core/ui/components/models/input-base.type';
import JbText from '@core/ui/components/jb-inputs/jb-text/jb-text';
import JbTextAreaInput from '@core/ui/components/jb-inputs/jb-text-area/jb-text-area';
import JbCheckbox from '@core/ui/components/jb-inputs/jb-checkbox/jb-checkbox';
import JbRadio from '@core/ui/components/jb-inputs/jb-radio/jb-radio';
import JbNumber from '@core/ui/components/jb-inputs/jb-number/jb-number';
import JbSwitch from '@core/ui/components/jb-inputs/jb-switch/jb-switch';
import JbRangeSlider from '@core/ui/components/jb-inputs/jb-range-slider/jb-range-slider';
import JbSelect from '@core/ui/components/jb-inputs/jb-select/jb-select';
import JbTimePicker from '@core/ui/components/jb-inputs/jb-time-picker/jb-time-picker';
import JbDatePicker from '@core/ui/components/jb-inputs/jb-date-picker/jb-date-picker';
import JbPassword from '@core/ui/components/jb-inputs/jb-password/jb-password';
import JbPhone from '../ui/components/jb-inputs/jb-phone/jb-phone';
import JbFileUpload from '@core/ui/components/jb-inputs/jb-file-input/jb-file-input';
import JbLookup from '@core/ui/components/jb-inputs/jb-lookup/jb-lookup';
import JbEditor from '@/core/ui/components/jb-inputs/jb-editor/jb-editor';
import JbSimpleCalendar from '@core/ui/components/jb-inputs/jb-simple-calendar/jb-simple-calendar';
import JbSegmentedControl from '@core/ui/components/jb-segmented-control/jb-segmented-control';
import React from 'react';

// Define the inputs component map
export const INPUTS_COMPONENTS_MAP = {
	[INPUT_TYPE.TEXT]: JbText as React.FC<InputComponentProps>,
	[INPUT_TYPE.TEXT_AREA]: JbTextAreaInput as React.FC<InputComponentProps>,
	[INPUT_TYPE.CHECKBOX]: JbCheckbox as React.FC<InputComponentProps>,
	[INPUT_TYPE.RADIO]: JbRadio as React.FC<InputComponentProps>,
	[INPUT_TYPE.NUMBER]: JbNumber as React.FC<InputComponentProps>,
	[INPUT_TYPE.PASSWORD]: JbPassword as React.FC<InputComponentProps>,
	[INPUT_TYPE.SWITCH]: JbSwitch as React.FC<InputComponentProps>,
	[INPUT_TYPE.RANGE_SLIDER]: JbRangeSlider as React.FC<InputComponentProps>,
	[INPUT_TYPE.SELECT]: JbSelect as React.FC<InputComponentProps>,
	[INPUT_TYPE.LOOKUP]: JbLookup as React.FC<InputComponentProps>,
	[INPUT_TYPE.FILE_UPLOAD]: JbFileUpload as React.FC<InputComponentProps>,
	[INPUT_TYPE.DATE_PICKER]: JbDatePicker as React.FC<InputComponentProps>,
	[INPUT_TYPE.TIME_PICKER]: JbTimePicker as React.FC<InputComponentProps>,
	[INPUT_TYPE.PHONE]: JbPhone as React.FC<InputComponentProps>,
	[INPUT_TYPE.URL]: JbText as React.FC<InputComponentProps>,
	[INPUT_TYPE.TEXT_EDITOR]: JbEditor as React.FC<InputComponentProps>,
	[INPUT_TYPE.SIMPLE_CALENDAR]:
		JbSimpleCalendar as React.FC<InputComponentProps>,
	[INPUT_TYPE.SEGMENTED_CONTROL]:
		JbSegmentedControl as React.FC<InputComponentProps>
};

import {IInputBase} from '@core/ui/components/models/input-base.interface';
import {DatePickerType, DateValue, DatesRangeValue} from '@mantine/dates';
import {OpenDatePickerType} from './jb-date-picker.type';
import {ManipulateType} from 'dayjs';

export interface IJbDatePickerInput extends IInputBase<Date> {
	type?: DatePickerType;
	value?: Date;
	date?: Date;
	defaultDate?: Date;
	defaultValue?: DateValue | DatesRangeValue | Date[];
	valueFormat?: string;
	minDate?: Date;
	maxDate?: Date;
	clearable?: boolean;
	closeOnChange?: boolean;
	hideWeekdays?: boolean;
	dropDownType?: OpenDatePickerType;
	rightSection?: React.ReactNode;
	minValueGap?: IMinValueGap;
}
export interface IMinValueGap {
	value: number;
	type: ManipulateType;
}

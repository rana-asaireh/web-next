import {DatePickerType} from '@mantine/dates';
import {IInputBase} from '@core/ui/components/models/input-base.interface';

export interface IJbSimpleCalendar extends IInputBase<Date | Date[]> {
	value?: Date | Date[];
	type?: DatePickerType;
	minDate?: Date;
	maxDate?: Date;
	defaultDate?: Date;
	hideWeekdays?: boolean;
}

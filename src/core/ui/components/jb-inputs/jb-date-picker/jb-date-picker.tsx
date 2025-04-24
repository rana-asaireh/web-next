import React from 'react';
import {
	DatePickerInput,
	DateValue,
	DatesRangeValue,
	DayOfWeek
} from '@mantine/dates';
import {IJbDatePickerInput} from './models/jb-date-picker.interface';
import '@mantine/dates/styles.css';
import {isRequiredField} from '@core/utils/validations/schema-validations/form-schema.validation';
import {useLocale} from 'next-intl';
import 'dayjs/locale/ar';
import {generateDateFromStringDate} from '@/core/utils/time';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import {IconCalendarEvent, IconX} from '@tabler/icons-react';

dayjs.extend(utc);

const JbDatePicker: React.FC<{
	schema: IJbDatePickerInput;
	value: string | DatesRangeValue | DateValue | Date[];
	onChange?: React.Dispatch<
		React.SetStateAction<{
			value: string | string[] | DatesRangeValue | DateValue | Date[];
		}>
	>;
}> = ({schema, value, onChange}) => {
	const locale = useLocale();
	const {
		type,
		label,
		description,
		error,
		disabled,
		valueFormat = 'DD MMMM YYYY',
		minDate,
		maxDate,
		clearable = true,
		closeOnChange,
		date,
		defaultDate,
		hideWeekdays,
		dropDownType,
		size,
		placeholder,
		radius,
		rightSection = <IconCalendarEvent />
	} = schema;

	const isRangeDatePicker = type === 'range';

	const handleChange = (
		value: string | string[] | DatesRangeValue | DateValue | Date[] | null
	) => {
		if (value) {
			if (type === 'range') {
				value = (value as Date[]).map((val) => {
					return val
						? dayjs(val?.toString()).utc(true).toDate()
						: val;
				});
			} else {
				value =
					type === 'multiple' && Array.isArray(value)
						? dayjs(value.join(',')).utc(true).toISOString()
						: (dayjs(value?.toString())
							.utc(true)
							.toISOString() as string);
			}
		}

		if (onChange) {
			onChange({value});
		}
	};
	const isRequired = isRequiredField({validations: schema.validations});
	const parsedValue = generateDateFromStringDate({value});
	const finalValue =
		type !== 'range'
			? parsedValue
			: ((value || []) as DatesRangeValue | DateValue | Date[]);
	const finalValueNotHaveNull = isRangeDatePicker
		? (finalValue as DatesRangeValue)?.some((val) => val !== null)
		: !!finalValue;

	// 5 represents Friday and 6 represent Saturday.
	// for more info https://mantine.dev/dates/date-picker/#weekend-days
	const weekendDays: DayOfWeek[] | undefined = [5, 6];

	return (
		<DatePickerInput
			weekendDays={weekendDays}
			type={type}
			size={size}
			radius={radius}
			value={finalValue}
			date={date}
			defaultDate={defaultDate}
			label={label}
			placeholder={placeholder}
			description={description}
			withAsterisk={isRequired}
			error={error}
			disabled={disabled}
			valueFormat={valueFormat}
			minDate={minDate}
			maxDate={maxDate}
			clearable={!disabled && clearable}
			closeOnChange={closeOnChange}
			hideWeekdays={hideWeekdays}
			allowSingleDateInRange
			rightSection={
				clearable && finalValue && finalValueNotHaveNull ? (
					<IconX
						name="clear"
						className={disabled ? '' : 'cursor-pointer'}
						size={16}
						onClick={() =>
							!disabled &&
							handleChange(
								isRangeDatePicker ? [null, null] : null
							)
						}
					/>
				) : (
					rightSection
				)
			}
			firstDayOfWeek={0}
			dropdownType={dropDownType}
			locale={locale}
			onChange={handleChange}
		/>
	);
};

export default JbDatePicker;

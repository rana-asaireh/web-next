import React from 'react';
import {DatePicker, DateValue, DatesRangeValue} from '@mantine/dates';
import '@mantine/dates/styles.css';
import {useLocale} from 'next-intl';
import 'dayjs/locale/ar';
import {IJbSimpleCalendar} from './models/jb-simple-calendar.model';
import {generateDateFromStringDate} from '@/core/utils/time';
import {Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';

const JbSimpleCalendar: React.FC<{
	schema: IJbSimpleCalendar;
	value: string | DatesRangeValue | DateValue | Date[];
	onChange?: React.Dispatch<
		React.SetStateAction<{value: DatesRangeValue | DateValue | Date[]}>
	>;
}> = ({schema, value, onChange}) => {
	const locale = useLocale();

	const {
		type = 'multiple',
		minDate,
		maxDate,
		defaultDate,
		hideWeekdays,
		error,
		size = 'lg'
	} = schema;

	const handleChange = (
		value: DatesRangeValue | DateValue | Date[] | null
	) => {
		if (onChange) {
			onChange({value});
		}
	};

	const parsedValue = generateDateFromStringDate({value});

	// return array of date for range , date | undefined for single calendar date
	const calendarValue =
		type !== 'range'
			? parsedValue
			: value
				? (value as DatesRangeValue | DateValue | Date[])
				: undefined;

	return (
		<>
			<DatePicker
				allowDeselect
				type={type}
				size={size}
				value={calendarValue}
				defaultDate={defaultDate}
				minDate={minDate}
				maxDate={maxDate}
				hideWeekdays={hideWeekdays}
				locale={locale}
				onChange={handleChange}
			/>
			{error && (
				<Text c={LAYOUT_COLORS.DANGER_COLOR} fz="sm">
					{error}
				</Text>
			)}
		</>
	);
};

export default JbSimpleCalendar;

/**
 * Splits a time string in "HH:MM" format into an array of hours and minutes.
 * @param time - The time string to be split.
 * @returns {[number, number]} - An array with hours and minutes.
 */

import {DatesRangeValue, DateValue} from '@mantine/dates';
import {DateTimeFormatOptions} from 'next-intl';
import {getDirection} from './general';
import {DIRECTIONS} from '../constants/general';
import {
	ITranslateFunction,
	LanguagesAbbreviations
} from '../models/translation.interface';
import dayjs from 'dayjs';

export const splitTime = ({time}: {time: string}): [number, number] => {
	return time.split(':').map(Number) as [number, number];
};

export const getFullYear = (): number => {
	return new Date().getFullYear();
};

/**
 * Formats a date string into the "DD MMMM, YYYY" format, with support for different locales.
 *
 * @param {string} dateString - The date string to format.
 * @param {string} [locale='en-GB'] - The locale to use for formatting the date (default is 'en-GB').
 * @param format
 * @param {boolean} withDay - Show format date with day.
 * @return {string} The formatted date string.
 */
export const formatDate = ({
	dateString,
	locale = 'en-GB',
	format = {
		day: '2-digit',
		month: 'long',
		year: 'numeric'
	},
	withDay = true
}: {
	dateString: string | Date;
	withDay?: boolean;
	locale?: string;
	format?: DateTimeFormatOptions | undefined;
}): string => {
	const date = new Date(dateString);

	// for rtl locales dates
	if (getDirection({locale: locale.toLowerCase()}) == DIRECTIONS.RTL) {
		const rtlFormat = date.toLocaleDateString('en-GB', format);
		const [day, , year] = rtlFormat.split(' ');
		const formattedMonth = date.toLocaleDateString(locale, {month: 'long'});

		return `\u202B${withDay ? `${day} ` : ''} ${formattedMonth}، ${year}\u202C`;
	}
	const formattedDate = date.toLocaleDateString(locale, format);
	// Split the date string and add commas in appropriate places
	const [month, day, year] = formattedDate.split(' ');
	const formattedDay = day.split(',')[0];

	return `${withDay ? `${formattedDay} ` : ''}${month}, ${year}`;
};

export const generateDateFromStringDate = ({
	value
}: {
	value: string | DatesRangeValue | DateValue | Date[];
}): DatesRangeValue | DateValue | Date[] => {
	if (typeof value === 'string') {
		const date = new Date(value);

		return isNaN(date.getTime()) ? new Date() : date;
	}

	return value;
};

/**
 * Validates a given time zone string and defaults to 'UTC' if invalid.
 *
 * @example
 * // Returns 'UTC' because 'آسيا/جاكرتا' is invalid
 * validateTimeZone('آسيا/جاكرتا');
 *
 * @param {string | undefined} timeZone - The time zone string to validate (e.g., 'Asia/Jakarta').
 * @returns {string} - Returns the valid time zone or 'UTC' if invalid.
 */
const validateTimeZone = (timeZone: string | undefined): string => {
	// List of valid time zones can be extended as needed
	const validTimeZones = Intl.supportedValuesOf('timeZone');

	return timeZone && validTimeZones.includes(timeZone) ? timeZone : 'UTC'; // Default to UTC if invalid
};

export const getMeridiemTime = ({
	date,
	locale,
	timeZone
}: {
	date: Date | string;
	locale: LanguagesAbbreviations;
	timeZone?: string;
}): string => {
	return new Date(date).toLocaleTimeString([locale], {
		hour: '2-digit',
		minute: '2-digit',
		hour12: true,
		timeZone: validateTimeZone(timeZone)
	});
};

// expected result is 15 october 2024 - 10:22 PM
export const formatDateTime = ({
	date,
	locale,
	timeZone = dayjs.tz.guess()
}: {
	date: Date;
	locale: LanguagesAbbreviations;
	timeZone?: string;
}): string => {
	return `${formatDate({dateString: date?.toISOString(), locale})} - ${getMeridiemTime({date: date, locale, timeZone})}`;
};

/**
 * Returns the difference between two dates in years and months, formatted as 'X years Y months'.
 *
 * @param {string} startDate - The starting date in string format.
 * @param {string} endDate - The ending date in string format.
 * @param {ITranslateFunction} t - translations.
 * @returns {string} A formatted string showing the difference in years and months.
 */
export const getFormattedDateDifference = ({
	startDate,
	endDate,
	t
}: {
	startDate: string;
	endDate: string;
	t: ITranslateFunction;
}): string => {
	const start = dayjs(startDate);
	const end = dayjs(endDate).add(1, 'day');

	const years = end.diff(start, 'year');
	const months = end.diff(start.add(years, 'year'), 'month');

	const yearLabel = years > 0 ? `${t('year', {count: years})}` : undefined;
	const monthLabel =
		months > 0 ? `${t('month', {count: months})}` : undefined;

	return !years && !months
		? ''
		: `(${[yearLabel, monthLabel].filter(Boolean).join(' ')})`;
};

// Check if the parsed date is valid and if the original string is the same when converted back to ISO format
export const isValidDateString = ({
	dateString
}: {
	dateString: string;
}): boolean => {
	const date = new Date(dateString);

	return !isNaN(date.getTime()) && date.toISOString() === dateString;
};

/**
 * Formats a date string based on locale and UTC preference.
 */
export const DATE_TIME_FORMAT = ({
	date,
	locale,
	isUTC = false,
	t
}: {
	date: string;
	locale: string;
	isUTC: boolean;
	t: ITranslateFunction;
}): string =>
	dayjs(date)
		.utc(isUTC)
		.locale(locale)
		.format(`D MMMM${t('comma')} YYYY - hh:mm A`);

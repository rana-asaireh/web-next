import dayjs from 'dayjs';
import {splitTime} from '../../time';
import {PhoneNumberUtil} from 'google-libphonenumber';
import {DEFAULT_VALIDATION_MESSAGES} from '@/core/constants/validations.constant';
import {useTranslations} from 'next-intl';
import {IJbValidationRule} from '@/core/ui/components/models/validations.type';
import {ZodTypeAny} from 'zod';

// Utility method to convert file size from bytes to megabytes
const convertToMB = (size: number): number => size / (1024 * 1024);

/**
 * Validates that a file or array of files match the allowed types.
 * @param file - A single file or an array of files to be validated.
 * @param allowedTypes - Array of allowed file types (e.g., ['jpeg', 'png']).
 * @returns {boolean} - Returns true if all files match the allowed types, otherwise false.
 */
export const validateFileType = (
	file: File | File[],
	allowedTypes: string[]
): boolean => {
	const checkFileType = (type: string) => {
		const mainType = type.split('/')[1];

		return allowedTypes.includes(mainType);
	};

	return Array.isArray(file)
		? file.every((item) => checkFileType(item.type))
		: checkFileType(file.type);
};

/**
 * Validates that a file or array of files do not exceed the maximum allowed size.
 * @param file - A single file or an array of files to be validated.
 * @param maxSize - Maximum allowed file size in megabytes.
 * @returns {boolean} - Returns true if all files are within the allowed size, otherwise false.
 */
export const validateFileSize = (
	file: File | File[],
	maxSize: number
): boolean => {
	return Array.isArray(file)
		? file.every((item) => convertToMB(item.size) <= maxSize)
		: convertToMB(file.size) <= maxSize;
};

/**
 * Validates that a date is not before the specified minimum date.
 * @param date - The date to be validated.
 * @param minDate - The minimum allowed date.
 * @returns {boolean} - Returns true if the date is on or after the minimum date, otherwise false.
 */
export const validateMinDate = (date: Date, minDate: Date): boolean =>
	!date || !dayjs(date).isBefore(dayjs(minDate), 'days');

/**
 * Validates that a date is not after the specified maximum date.
 * @param date - The date to be validated.
 * @param maxDate - The maximum allowed date.
 * @returns {boolean} - Returns true if the date is on or before the maximum date, otherwise false.
 */
export const validateMaxDate = (date: Date, maxDate: Date): boolean =>
	!dayjs(date).isAfter(dayjs(maxDate), 'days');

/**
 * Validates that a time is not before the specified minimum time.
 * @param time - The time to be validated in "HH:MM" format.
 * @param minTime - The minimum allowed time in "HH:MM" format.
 * @returns {boolean} - Returns true if the time is on or after the minimum time, otherwise false.
 */
export const validateMinTime = (time: string, minTime: string): boolean => {
	const [hours, minutes] = splitTime({time});
	const [minHours, minMinutes] = splitTime({time: minTime});

	return hours > minHours || (hours === minHours && minutes >= minMinutes);
};

/**
 * Validates that a time is not after the specified maximum time.
 * @param time - The time to be validated in "HH:MM" format.
 * @param maxTime - The maximum allowed time in "HH:MM" format.
 * @returns {boolean} - Returns true if the time is on or before the maximum time, otherwise false.
 */
export const validateMaxTime = (time: string, maxTime: string): boolean => {
	const [hours, minutes] = splitTime({time});
	const [maxHours, maxMinutes] = splitTime({time: maxTime});

	return hours < maxHours || (hours === maxHours && minutes <= maxMinutes);
};

export const isPhoneValid = ({phone}: {phone: string}): boolean => {
	const phoneUtil = PhoneNumberUtil.getInstance();
	try {
		return phone.length > 0
			? phoneUtil.isValidNumber(phoneUtil.parseAndKeepRawInput(phone))
			: true;
	} catch {
		return false;
	}
};

/**
 * Handles the default validation message for a given validation rule.
 * @param validation - The validation rule to handle.
 * @returns {string} - The default validation message.
 */
export const HandleDefaultValidationMessage = (
	validation: IJbValidationRule
): string => {
	const t = useTranslations('core');
	if (!validation?.rule) {
		return '';
	}

	return DEFAULT_VALIDATION_MESSAGES[
		validation?.rule?.toUpperCase() as keyof typeof DEFAULT_VALIDATION_MESSAGES
	]({t, value: validation?.value as string});
};

/**
 * Handles required validation for non-string and non-array inputs like files, date, and time.
 * @param params - The parameters including schema, message and shouldSkipValidationRule.
 * @returns {ZodTypeAny} - The schema with custom required field validation.
 */
export const handleCustomRequiredFieldValidation = ({
	schema,
	message,
	shouldSkipValidationRule
}: {
	schema: ZodTypeAny;
	message: string;
	shouldSkipValidationRule: boolean;
}): ZodTypeAny => {
	return schema.refine(
		(value) =>
			shouldSkipValidationRule
				? true
				: value &&
					value !== '' &&
					!(Array.isArray(value) && value.length === 0),
		{
			message
		}
	);
};

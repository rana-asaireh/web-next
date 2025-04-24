import {getUserAge} from './../utils/general';
import {
	ZodArray,
	ZodNullable,
	ZodOptional,
	ZodString,
	ZodTypeAny,
	ZodUnion
} from 'zod';
import {
	IJbValidationRule,
	ValidationRuleType
} from '@core/ui/components/models/validations.type';
import {ITranslateFunction} from '../models/translation.interface';
import {
	handleCustomRequiredFieldValidation,
	HandleDefaultValidationMessage,
	isPhoneValid,
	validateFileSize,
	validateFileType,
	validateMaxDate,
	validateMaxTime,
	validateMinDate,
	validateMinTime
} from '@core/utils/validations/schema-validations/shared-validations-methods.validation';

// Default validation messages for various validation rules
export const DEFAULT_VALIDATION_MESSAGES = {
	REQUIRED: ({t}: {t: ITranslateFunction}): string =>
		t('required_validation'),
	INVALID_TYPE: ({t}: {t: ITranslateFunction}): string =>
		t('invalid_type_validation'),
	LENGTH: ({
		t,
		value
	}: {
		t: ITranslateFunction;
		value?: string | number | Date;
	}): string => t('length_validation', {value}),
	EMAIL: ({t}: {t: ITranslateFunction}): string => t('email_validation'),
	URL: ({t}: {t: ITranslateFunction}): string => t('url_validation'),
	MIN: ({
		t,
		value
	}: {
		t: ITranslateFunction;
		value?: string | number | Date;
	}): string => t('min_validation', {value}),
	MAX: ({
		t,
		value
	}: {
		t: ITranslateFunction;
		value?: string | number | Date;
	}): string => t('max_validation', {value}),
	GREATER_THAN: ({
		t,
		value
	}: {
		t: ITranslateFunction;
		value?: string | number | Date;
	}): string => t('greater_than_validation', {value}),
	GREATER_THAN_EQUAL: ({
		t,
		value
	}: {
		t: ITranslateFunction;
		value?: string | number | Date;
	}): string => t('greater_than_equal_validation', {value}),
	LESS_THAN: ({
		t,
		value
	}: {
		t: ITranslateFunction;
		value?: string | number | Date;
	}): string => t('less_than_validation', {value}),
	LESS_THAN_EQUAL: ({
		t,
		value
	}: {
		t: ITranslateFunction;
		value?: string | number | Date;
	}): string => t('less_than_equal_validation', {value}),
	INT: ({t}: {t: ITranslateFunction}): string => t('int_validation'),
	POSITIVE: ({t}: {t: ITranslateFunction}): string =>
		t('positive_validation'),
	NEGATIVE: ({t}: {t: ITranslateFunction}): string =>
		t('negative_validation'),
	MULTIPLE_OF: ({
		t,
		value
	}: {
		t: ITranslateFunction;
		value?: string | number | Date;
	}): string => t('multiple_of_validation', {value}),
	DATE: ({t}: {t: ITranslateFunction}): string => t('date_validation'),
	TIME: ({t}: {t: ITranslateFunction}): string => t('time_validation'),
	MATCH: ({t}: {t: ITranslateFunction}): string => t('match_validation'),
	REGEX: ({t}: {t: ITranslateFunction}): string => t('regex_validation'),
	FILE_TYPE: ({
		t,
		value
	}: {
		t: ITranslateFunction;
		value?: string | number | Date;
	}): string => t('file_type_validation', {value}),
	FILE_SIZE: ({
		t,
		value
	}: {
		t: ITranslateFunction;
		value?: string | number | Date;
	}): string => t('file_size_validation', {value}),
	MIN_DATE: ({
		t,
		value
	}: {
		t: ITranslateFunction;
		value?: string | number | Date;
	}): string => t('min_date_validation', {value}),
	MAX_DATE: ({
		t,
		value
	}: {
		t: ITranslateFunction;
		value?: string | number | Date;
	}): string => t('max_date_validation', {value}),
	MIN_TIME: ({
		t,
		value
	}: {
		t: ITranslateFunction;
		value?: string | number | Date;
	}): string => t('min_time_validation', {value}),
	MAX_TIME: ({
		t,
		value
	}: {
		t: ITranslateFunction;
		value?: string | number | Date;
	}): string => t('max_time_validation', {value}),
	PHONE: ({t}: {t: ITranslateFunction}): string => t('phone_validation')
};

// Validation rules mapping
export const VALIDATION_RULES: {[key: string]: ValidationRuleType} = {
	LENGTH: 'length',
	EMAIL: 'email',
	URL: 'url',
	REQUIRED: 'required',
	MIN: 'min',
	MAX: 'max',
	GREATER_THAN: 'gt',
	GREATER_THAN_EQUAL: 'gte',
	LESS_THAN: 'lt',
	LESS_THAN_EQUAL: 'lte',
	INT: 'int',
	POSITIVE: 'positive',
	NEGATIVE: 'negative',
	MULTIPLE_OF: 'multipleOf',
	DATE: 'date',
	TIME: 'time',
	MATCH: 'match',
	NOT_MATCH: 'notMatch',
	REGEX: 'regex',
	FILE_TYPE: 'fileType',
	FILE_SIZE: 'fileSize',
	MIN_DATE: 'minDate',
	MAX_DATE: 'maxDate',
	MIN_TIME: 'minTime',
	MAX_TIME: 'maxTime',
	PHONE: 'phone',
	SALARY_LIMIT: 'salaryLimit',
	EXPERIENCE_LIMIT: 'experienceLimit',
	DAYS_LIMIT: 'daysLimit',
	TEXT_LIMIT: 'textLimit',
	EXPERIENCE_FILTER_LIMIT: 'experienceFilterLimit',
	SALARY_FILTER_LIMIT: 'salaryFilterLimit',
	DURATION_LIMIT: 'durationLimit',
	GREATER_THAN_FIELD: 'greaterThanField',
	LESS_THAN_FIELD: 'lessThanField',
	DATE_EARLIER_THAN: 'dateEarlierThan',
	DATE_GREATER_THAN: 'dateLaterThan',
	DEPENDENT_FIELD_REQUIRED: 'dependentFieldRequired',
	AGE_GREATER_THAN: 'ageGreaterThan',
	DEPENDENT_FIELD_CUSTOM_REGEX: 'customRegex'
};

export const DEPENDENCY_VALIDATIONS = [
	VALIDATION_RULES.MATCH,
	VALIDATION_RULES.NOT_MATCH,
	VALIDATION_RULES.GREATER_THAN_FIELD,
	VALIDATION_RULES.LESS_THAN_FIELD,
	VALIDATION_RULES.DATE_EARLIER_THAN,
	VALIDATION_RULES.DATE_GREATER_THAN,
	VALIDATION_RULES.DEPENDENT_FIELD_REQUIRED,
	VALIDATION_RULES.DEPENDENT_FIELD_CUSTOM_REGEX
];

// Validation methods mapping to Zod methods
export const validationMethods = {
	[VALIDATION_RULES.LENGTH]: 'length',
	[VALIDATION_RULES.MIN]: 'min',
	[VALIDATION_RULES.MAX]: 'max',
	[VALIDATION_RULES.GREATER_THAN]: 'gt',
	[VALIDATION_RULES.GREATER_THAN_EQUAL]: 'gte',
	[VALIDATION_RULES.LESS_THAN]: 'lt',
	[VALIDATION_RULES.LESS_THAN_EQUAL]: 'lte',
	[VALIDATION_RULES.MULTIPLE_OF]: 'multipleOf',
	[VALIDATION_RULES.REGEX]: 'regex',
	[VALIDATION_RULES.EMAIL]: 'email',
	[VALIDATION_RULES.URL]: 'url',
	[VALIDATION_RULES.INT]: 'int',
	[VALIDATION_RULES.POSITIVE]: 'positive',
	[VALIDATION_RULES.NEGATIVE]: 'negative',
	[VALIDATION_RULES.DATE]: 'date',
	[VALIDATION_RULES.TIME]: 'time'
};

// Custom validation methods using Zod's refine
export const validationMethodsRefine = {
	/**
	 * Handles the required validation for various field types.
	 * @param schema - The Zod schema.
	 * @param validation - The validation rule.
	 * @param t - The translation function.
	 * @returns {ZodTypeAny} - The updated Zod schema with required validation.
	 */
	[VALIDATION_RULES.REQUIRED]: (
		schema: ZodTypeAny,
		validation: IJbValidationRule,
		_t: ITranslateFunction,
		shouldSkipValidationRule: boolean
	): ZodTypeAny => {
		const message =
			validation?.message || HandleDefaultValidationMessage(validation);

		if (schema instanceof ZodString || schema instanceof ZodArray) {
			return schema.min(1, {message});
		} else if (
			schema instanceof ZodOptional ||
			schema instanceof ZodNullable ||
			ZodUnion
		) {
			return handleCustomRequiredFieldValidation({
				schema,
				message,
				shouldSkipValidationRule
			});
		} else {
			return schema;
		}
	},
	/**
	 * Validates the file type against allowed types.
	 * @param schema - The Zod schema.
	 * @param validation - The validation rule.
	 * @param t - The translation function.
	 * @returns {ZodTypeAny} - The updated Zod schema with file type validation.
	 */
	[VALIDATION_RULES.FILE_TYPE]: (
		schema: ZodTypeAny,
		validation: IJbValidationRule,
		t: ITranslateFunction
	): ZodTypeAny => {
		const allowedTypes = validation?.value ?? [];
		const message =
			validation?.message ||
			DEFAULT_VALIDATION_MESSAGES.FILE_TYPE({
				t,
				value: Array.isArray(allowedTypes)
					? allowedTypes?.join(', ')
					: (allowedTypes as string)
			});

		return schema.refine(
			(file: File | File[]) =>
				validateFileType(file, allowedTypes as string[]),
			{message}
		);
	},
	/**
	 * Validates the file size against the maximum allowed size.
	 * @param schema - The Zod schema.
	 * @param validation - The validation rule.
	 * @param t - The translation function.
	 * @returns {ZodTypeAny} - The updated Zod schema with file size validation.
	 */
	[VALIDATION_RULES.FILE_SIZE]: (
		schema: ZodTypeAny,
		validation: IJbValidationRule,
		t: ITranslateFunction
	): ZodTypeAny => {
		const maxSize = validation?.value as number; // maxSize is in MB
		const message =
			validation?.message ||
			DEFAULT_VALIDATION_MESSAGES.FILE_SIZE({t, value: maxSize});

		return schema.refine(
			(file: File | File[]) => validateFileSize(file, maxSize),
			{message}
		);
	},
	/**
	 * Validates that a date is not before the specified minimum date.
	 * @param schema - The Zod schema.
	 * @param validation - The validation rule.
	 * @param t - The translation function.
	 * @returns {ZodTypeAny} - The updated Zod schema with minimum date validation.
	 */
	[VALIDATION_RULES.MIN_DATE]: (
		schema: ZodTypeAny,
		validation: IJbValidationRule,
		t: ITranslateFunction
	): ZodTypeAny => {
		const minDate = validation?.value as Date;
		const message =
			validation?.message ||
			DEFAULT_VALIDATION_MESSAGES.MIN_DATE({
				t,
				value: minDate.toDateString()
			});

		return schema.refine((date: Date) => validateMinDate(date, minDate), {
			message
		});
	},
	/**
	 * Validates that a date is not after the specified maximum date.
	 * @param schema - The Zod schema.
	 * @param validation - The validation rule.
	 * @returns {ZodTypeAny} - The updated Zod schema with maximum date validation.
	 */
	[VALIDATION_RULES.MAX_DATE]: (
		schema: ZodTypeAny,
		validation: IJbValidationRule,
		t: ITranslateFunction
	): ZodTypeAny => {
		const maxDate = validation?.value as Date;
		const message =
			validation?.message ||
			DEFAULT_VALIDATION_MESSAGES.MAX_DATE({
				t,
				value: maxDate.toDateString()
			});

		return schema.refine((date: Date) => validateMaxDate(date, maxDate), {
			message
		});
	},
	/**
	 * Validates that a time is not before the specified minimum time.
	 * @param schema - The Zod schema.
	 * @param validation - The validation rule.
	 * @param t - The translation function.
	 * @returns {ZodTypeAny} - The updated Zod schema with minimum time validation.
	 */
	[VALIDATION_RULES.MIN_TIME]: (
		schema: ZodTypeAny,
		validation: IJbValidationRule,
		t: ITranslateFunction
	): ZodTypeAny => {
		const minTime = validation?.value as string;
		const message =
			validation?.message ||
			DEFAULT_VALIDATION_MESSAGES.MIN_TIME({t, value: minTime});

		return schema.refine((time: string) => validateMinTime(time, minTime), {
			message
		});
	},
	/**
	 * Validates that a time is not after the specified maximum time.
	 * @param schema - The Zod schema.
	 * @param validation - The validation rule.
	 * @param t - The translation function.
	 * @returns {ZodTypeAny} - The updated Zod schema with maximum time validation.
	 */
	[VALIDATION_RULES.MAX_TIME]: (
		schema: ZodTypeAny,
		validation: IJbValidationRule,
		t: ITranslateFunction
	): ZodTypeAny => {
		const maxTime = validation?.value as string;
		const message =
			validation?.message ||
			DEFAULT_VALIDATION_MESSAGES.MAX_TIME({t, value: maxTime});

		return schema.refine((time: string) => validateMaxTime(time, maxTime), {
			message
		});
	},
	[VALIDATION_RULES.PHONE]: (
		schema: ZodTypeAny,
		validation: IJbValidationRule,
		t: ITranslateFunction
	): ZodTypeAny => {
		const message =
			validation?.message || DEFAULT_VALIDATION_MESSAGES.PHONE({t});

		return schema.refine(
			(phone: string) => {
				return isPhoneValid({phone});
			},
			{
				message
			}
		);
	},
	[VALIDATION_RULES.AGE_GREATER_THAN]: (
		schema: ZodTypeAny,
		validation: IJbValidationRule
	): ZodTypeAny => {
		const message = validation?.message;

		return schema.refine(
			(date: Date) => {
				if (!date) return true;
				const age = getUserAge({birthDate: date?.toString()});

				return age >= MINIMUM_DEFAULT_AGE;
			},
			{
				message
			}
		);
	}
};

/**
 * Minimum  salary limit.
 */
export const MIN_SALARY_LIMIT = 1;

/**
 * Maximum  salary limit.
 */
export const SALARY_LIMIT = 10000000000;

/**
 * Maximum  experience limit.
 */
export const EXPERIENCE_LIMIT = 60;

/**
 * Maximum  experience filter limit.
 */
export const EXPERIENCE_FILTER_LIMIT = 50;

/**
 * Maximum  salary filter limit.
 */
export const SALARY_FILTER_LIMIT = 50000;

/**
 * Maximum  days limit.
 */
export const DAYS_LIMIT = 9999;

/**
 * Maximum  duration limit
 */
export const DURATION_LIMIT = 1440;

/**
 * Maximum  text length.
 */
export const TEXT_LIMIT = 256;

/**
 * Minimum default age.
 */
export const MINIMUM_DEFAULT_AGE = 18;

/**
 * Maximum  vacancy number.
 */
export const MAXIMUM_VACANCY = 10000000000;

export const PLATFORMS_REGEX_MAP = {
	google_meet: 'https://meet.google.com/',
	zoom: 'https://www.zoom.com/',
	microsoft_teams: 'https://teams.microsoft.com/',
	webex: 'https://webex.com/',
	other: ''
};

export const SOCIAL_MEDIA_URL_VALIDATION = {
	FACEBOOK: /^(https?:\/\/)?(www\.)?facebook.com\/?|^$/,
	X: /^(https?:\/\/)?(www\.)?x.com\/?|^$/,
	INSTAGRAM: /^(https?:\/\/)?(www\.)?instagram.com\/?|^$/,
	LINKEDIN: /^(https?:\/\/)?(www\.)?linkedin.com\/?|^$/
};

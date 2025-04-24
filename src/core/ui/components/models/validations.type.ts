import {IMinValueGap} from '@core/ui/components/jb-inputs/jb-date-picker/models/jb-date-picker.interface';

export interface IJbValidationRule {
	rule: ValidationRuleType;
	value?: string | number | RegExp | Date;
	message?: string;
	matchField?: string;
	isWithValue?: boolean;
	/* eslint-disable-next-line @typescript-eslint/no-unsafe-function-type */
	customMessageMethod?: Function;
	minValueGap?: IMinValueGap;
}

export type ValidationRuleType =
	| 'length'
	| 'email'
	| 'url'
	| 'required'
	| 'min'
	| 'max'
	| 'gt'
	| 'gte'
	| 'lt'
	| 'lte'
	| 'int'
	| 'positive'
	| 'negative'
	| 'multipleOf'
	| 'date'
	| 'time'
	| 'match'
	| 'notMatch'
	| 'regex'
	| 'fileType'
	| 'fileSize'
	| 'maxDate'
	| 'minDate'
	| 'minTime'
	| 'maxTime'
	| 'phone'
	| 'salaryLimit'
	| 'experienceLimit'
	| 'daysLimit'
	| 'textLimit'
	| 'experienceFilterLimit'
	| 'salaryFilterLimit'
	| 'durationLimit'
	| 'lessThanField'
	| 'greaterThanField'
	| 'dateEarlierThan'
	| 'dateLaterThan'
	| 'dependentFieldRequired'
	| 'ageGreaterThan'
	| 'customRegex';
export type TranslationFunction = (
	key: string,
	params?: {[key: string]: string | number | Date | undefined}
) => string;

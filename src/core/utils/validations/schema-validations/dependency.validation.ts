import {
	PLATFORMS_REGEX_MAP,
	VALIDATION_RULES
} from '@core/constants/validations.constant';
import dayjs from 'dayjs';
import {isNullable} from '@core/utils/general';
import {IMinValueGap} from '@core/ui/components/jb-inputs/jb-date-picker/models/jb-date-picker.interface';

export const VALIDATION_CONDITION: {
	[key: string]: ({
		inputValue,
		matchedFieldValue,
		minValueGap
	}: {
		inputValue: string;
		matchedFieldValue: string;
		minValueGap?: IMinValueGap;
	}) => boolean | '';
} = {
	[VALIDATION_RULES.DATE_GREATER_THAN]: ({
		inputValue,
		matchedFieldValue,
		minValueGap
	}: {
		inputValue: string;
		matchedFieldValue: string;
		minValueGap?: IMinValueGap;
	}) => {
		const {value = 0, type = 'days'} = minValueGap ?? {};

		return (
			inputValue &&
			matchedFieldValue &&
			!dayjs(inputValue).isAfter(
				dayjs(matchedFieldValue).add(value, type) // minValueGap?.value the value should be less in one value in this case EX: the requirement 7 i pass 6 to be same validation the reason of this isAfter
			)
		);
	},
	[VALIDATION_RULES.DATE_EARLIER_THAN]: ({
		inputValue,
		matchedFieldValue
	}: {
		inputValue: string;
		matchedFieldValue: string;
	}) => {
		return (
			inputValue &&
			matchedFieldValue &&
			!dayjs(inputValue).isBefore(dayjs(matchedFieldValue, 'day'))
		);
	},
	[VALIDATION_RULES.MATCH]: ({
		inputValue,
		matchedFieldValue
	}: {
		inputValue: string;
		matchedFieldValue: string;
	}) => {
		return inputValue !== matchedFieldValue;
	},
	[VALIDATION_RULES.NOT_MATCH]: ({
		inputValue,
		matchedFieldValue
	}: {
		inputValue: string;
		matchedFieldValue: string;
	}) => {
		return inputValue === matchedFieldValue;
	},
	[VALIDATION_RULES.LESS_THAN_FIELD]: ({
		inputValue,
		matchedFieldValue
	}: {
		inputValue: string;
		matchedFieldValue: string;
	}) => {
		return (
			inputValue && matchedFieldValue && inputValue >= matchedFieldValue
		);
	},
	[VALIDATION_RULES.GREATER_THAN_FIELD]: ({
		inputValue,
		matchedFieldValue
	}: {
		inputValue: string;
		matchedFieldValue: string;
	}) => {
		return (
			inputValue && matchedFieldValue && inputValue <= matchedFieldValue
		);
	},
	[VALIDATION_RULES.DEPENDENT_FIELD_REQUIRED]: ({
		inputValue,
		matchedFieldValue
	}: {
		inputValue: string;
		matchedFieldValue: string;
	}) => {
		return (
			isNullable({value: inputValue}) &&
			!isNullable({value: matchedFieldValue})
		);
	},
	[VALIDATION_RULES.DEPENDENT_FIELD_CUSTOM_REGEX]: ({
		inputValue,
		matchedFieldValue
	}: {
		inputValue: string;
		matchedFieldValue: string;
	}) => {
		const regex =
			PLATFORMS_REGEX_MAP[
				matchedFieldValue as keyof typeof PLATFORMS_REGEX_MAP
			];

		return !inputValue?.startsWith(regex);
	}
};

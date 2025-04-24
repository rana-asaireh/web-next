import {IJbCheckbox} from '@core/ui/components/jb-inputs/jb-checkbox/models/jb-checkbox.interface';
import {IJbRadio} from '@core/ui/components/jb-inputs/jb-radio/models/jb-radio.interface';
import {IJbSelect} from '@core/ui/components/jb-inputs/jb-select/models/jb-select.interface';
import {IJbPrimaryFiltersSchema} from '@core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';
import {LANGUAGES as LANGUAGESTYPE} from '@core/models/core.type';

export function getLookupMultiSelectValuesLabel({
	lookupValues,
	locale
}: {
	lookupValues: ITranslatedEntity[];
	locale: LANGUAGESTYPE;
}): string[] {
	return lookupValues?.map(
		(checklistValue) =>
			checklistValue?.translations?.[locale]?.Employer ||
			checklistValue.name
	);
}

export function getSingleCheckListValueLabel({
	checkListSchema,
	checkListValue
}: {
	checkListSchema:
		| IJbCheckbox
		| IJbRadio
		| IJbSelect
		| IJbPrimaryFiltersSchema;
	checkListValue: string | string[] | undefined;
}): string {
	return (checkListSchema?.options?.find(
		(option) => option.value === checkListValue
	)?.label || checkListValue) as string;
}

export function getMultipleCheckListValuesLabel({
	checkListValue,
	checkListSchema
}: {
	checkListValue?: string[];
	checkListSchema:
		| IJbCheckbox
		| IJbRadio
		| IJbSelect
		| IJbPrimaryFiltersSchema;
}): string[] | undefined {
	return checkListValue?.map((checklistVal) => {
		return (checkListSchema?.options?.find(
			(option) => checklistVal === option.value
		)?.label || checklistVal) as string;
	});
}

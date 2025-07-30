import {IKbCheckbox, IKbRadio, IKbSelect} from '@bloovo/web-core/inputs';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {ITranslatedEntity, IKbPrimaryFiltersSchema} from '@bloovo/web-core/ui';

export function getLookupMultiSelectValuesLabel({
	lookupValues,
	locale
}: {
	lookupValues: ITranslatedEntity[];
	locale: LANGUAGES_ABBREVIATION;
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
		| IKbCheckbox
		| IKbRadio
		| IKbSelect
		| IKbPrimaryFiltersSchema;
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
		| IKbCheckbox
		| IKbRadio
		| IKbSelect
		| IKbPrimaryFiltersSchema;
}): string[] | undefined {
	return checkListValue?.map((checklistVal) => {
		return (checkListSchema?.options?.find(
			(option) => checklistVal === option.value
		)?.label || checklistVal) as string;
	});
}

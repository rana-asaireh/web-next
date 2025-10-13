import {IKbCheckbox, IKbRadio, IKbSelect} from '@bloovo/web-core/inputs';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {InputSchema, ITranslatedEntity} from '@bloovo/web-core/ui';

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
	checkListSchema: InputSchema;
	checkListValue: string | string[] | undefined;
}): string {
	return ((
		checkListSchema as IKbCheckbox | IKbRadio | IKbSelect
	)?.options?.find((option) => option.value === checkListValue)?.label ||
		checkListValue) as string;
}

export function getMultipleCheckListValuesLabel({
	checkListValue,
	checkListSchema
}: {
	checkListValue?: string[];
	checkListSchema: InputSchema;
}): string[] | undefined {
	return checkListValue?.map((checklistVal) => {
		return ((
			checkListSchema as IKbCheckbox | IKbRadio | IKbSelect
		)?.options?.find((option) => checklistVal === option.value)?.label ||
			checklistVal) as string;
	});
}

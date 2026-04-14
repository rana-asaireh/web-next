import {IKbOption} from '@bloovo/web-core/ui';
import {IDependentDropdownsUnit} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {getFieldTranslation, isNullable} from '@bloovo/web-core/utils';

export const mapUnitToOption = ({locale, unit}: {locale: string; unit: IDependentDropdownsUnit}): IKbOption => ({
	label: getFieldTranslation({
		field: unit,
		locale
	}),
	value: unit._id,
	id: unit._id
});

export const filterUnitsByParent = (
	units: IDependentDropdownsUnit[],
	previousValues: (string | null | undefined)[]
): IDependentDropdownsUnit[] => {
	// First level has no parent filter - show all units
	if (previousValues.length === 0) return units;

	// Get all valid (non-null/undefined/empty) previous selected values
	const validPreviousValues = previousValues.filter((value): value is string => !isNullable({value}));

	// If no valid previous values, return all units (or empty based on your needs)
	if (validPreviousValues.length === 0) return units;

	// Filter units where parent matches any of the previously selected values
	// or units that have no parent (they are root-level items available to all)
	return units.filter((unit) => !unit.parent || validPreviousValues.includes(unit.parent));
};

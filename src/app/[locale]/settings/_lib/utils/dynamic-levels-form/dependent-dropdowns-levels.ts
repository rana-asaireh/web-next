import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {
	IDependentDropdownsItem,
	IDependentDropdownsUnit
} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

const mapUnitToOption = ({name, _id}: {name: string; _id: string}): IKbOption => ({
	label: name,
	value: _id,
	id: _id
});

const filterUnitsByParent = (
	units: IDependentDropdownsUnit[],
	previousValues: (string | null | undefined)[]
): IDependentDropdownsUnit[] => {
	// First level has no parent filter - show all units
	if (previousValues.length === 0) return units;

	// Get all valid (non-null/undefined/empty) previous selected values
	const validPreviousValues = previousValues.filter(
		(value): value is string => value !== null && value !== undefined && value !== ''
	);

	// If no valid previous values, return all units (or empty based on your needs)
	if (validPreviousValues.length === 0) return units;

	// Filter units where parent matches any of the previously selected values
	// or units that have no parent (they are root-level items available to all)
	return units.filter((unit) => !unit.parent || validPreviousValues.includes(unit.parent));
};

export const getLevelsFormSchema = ({
	t,
	dependentDropdownsData,
	previousValues
}: {
	t: ITranslateFunction;
	dependentDropdownsData?: IDependentDropdownsItem[];
	previousValues?: (string | null | undefined)[];
}): InputSchema[] => {
	if (!dependentDropdownsData?.length) return [];

	return dependentDropdownsData.map((item, index) => {
		// Pass all previous values up to this index for filtering
		const prevValues = index === 0 ? [] : previousValues?.slice(0, index) || [];
		const filteredUnits = filterUnitsByParent(item.units, prevValues);

		return {
			inputType: INPUT_TYPE.DROPDOWN,
			name: item.name,
			label: item.name,
			placeholder: t('select'),
			SWRConfig,
			columnsSpan: 6,
			searchable: true,
			isDebounced: false,
			clearable: true,
			options: () => filteredUnits.map(mapUnitToOption)
		} as InputSchema;
	});
};

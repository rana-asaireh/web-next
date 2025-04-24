import {useEffect} from 'react';
import {useListState} from '@mantine/hooks';
import {IStandardCheckboxProps} from '@core/ui/components/jb-inputs/jb-checkbox/models/standard-card-checkbox.interface';
import {
	IIndeterminateCheckboxValue,
	IUseIndeterminateCheckbox
} from '../models/indeterminate-checkbox.interface';
import {useFormContext} from 'react-hook-form';

export const useIndeterminateCheckbox = ({
	value = [],
	options = [],
	schemaName,
	onChange
}: {
	value?: string[];
	options?: IStandardCheckboxProps['options'];
	schemaName?: string;
	onChange?: (values: string[]) => void;
}): IUseIndeterminateCheckbox => {
	const {setValue} = useFormContext();

	// map options to state format
	const mapOptionsToState = () => {
		return options?.map(
			({
				label,
				value: optionValue,
				checked,
				id,
				optionDescription,
				disabled,
				shouldSelect,
				shouldUnSelect
			}) => ({
				label: label,
				value: optionValue ?? '',
				checked: checked || value?.includes(optionValue as string),
				key: id || optionValue || '',
				description: optionDescription || '',
				disabled: disabled ?? false,
				shouldSelect: shouldSelect ?? [],
				shouldUnSelect: shouldUnSelect ?? []
			})
		);
	};

	const [values, handlers] = useListState(mapOptionsToState());

	useEffect(() => {
		// Update the checkbox state whenever the options change, ensuring the state remains in sync with the latest options.
		handlers.setState(mapOptionsToState());
	}, [options]);

	useEffect(() => {
		// Update the form value in the React Hook Form context whenever the checkbox state changes or the schemaName is provided.
		if (schemaName) {
			setValue(schemaName, getCheckedValuesKeys({values}));
		}
	}, [values, schemaName]);

	// Filters the list of checkbox values to retrieve the keys of all checked items.
	const getCheckedValuesKeys = ({
		values
	}: {
		values: IIndeterminateCheckboxValue[];
	}) => {
		return values.filter(({checked}) => checked).map(({key}) => key);
	};

	// Determine checkbox states
	const allChecked = values.every((item) => item.checked);
	const indeterminate = values.some((item) => item.checked) && !allChecked;
	const allDisabled = values.every((item) => item.disabled);

	// Handle parent checkbox change
	const handleChange = (checked: boolean) => {
		handlers.setState((current) =>
			current.map(
				(item) => (item.disabled ? item : {...item, checked}) // Keep disabled items unchanged
			)
		);

		const updatedValues = values
			.map((item) => (checked ? item.value : ''))
			.filter(Boolean);

		onChange?.(checked ? (updatedValues as string[]) : []);
	};

	const handleSelectDependentOptions = ({
		dependentKeys,
		updatedValues,
		shouldSelect
	}: {
		dependentKeys: string[];
		updatedValues: IIndeterminateCheckboxValue[];
		shouldSelect: boolean;
	}) => {
		dependentKeys.forEach((key) => {
			const dependentIndex = updatedValues.findIndex(
				({value}) => value === key
			);
			if (dependentIndex !== -1) {
				handlers.setItemProp(dependentIndex, 'checked', shouldSelect);
			}
		});
	};

	//  to check dependencies and select additional options / shouldSelect
	const handleOptionChange = ({
		index,
		isChecked
	}: {
		index: number;
		isChecked: boolean;
	}) => {
		const updatedValues = [...values];
		handlers.setItemProp(index, 'checked', isChecked);
		const selectedOption = updatedValues[index];
		const hasShouldSelect = selectedOption?.shouldSelect?.length;
		const hasShouldUnselect = selectedOption?.shouldUnSelect?.length;

		if (isChecked && !!hasShouldSelect) {
			handleSelectDependentOptions({
				dependentKeys: selectedOption.shouldSelect,
				updatedValues,
				shouldSelect: true
			});
		} else if (!isChecked && !!hasShouldUnselect) {
			handleSelectDependentOptions({
				dependentKeys: selectedOption.shouldUnSelect,
				updatedValues,
				shouldSelect: false
			});
		}

		// Update the onChange callback
		const selectedValues = updatedValues
			.filter((item) => item.checked)
			.map((item) => item.value);
		onChange?.(selectedValues);
	};

	return {
		values,
		allChecked,
		allDisabled,
		indeterminate,
		handleChange,
		handleOptionChange
	};
};

import React, {useEffect} from 'react';
import {useFormContext} from 'react-hook-form';
import {IJbSelectFieldArray} from '@core/ui/components/jb-inputs/jb-select/models/jb-select.interface';
import {IJbOption} from '@core/ui/components/models/input-base.interface';

/**
 * Custom hook to manage and filter options for a select field in a form,
 * based on the selected values of a related field array.
 *
 * This hook will filter out options that are already selected from a list
 * of available options, and update the `setOptions` state with the filtered options.
 *
 * @param {Object} params - The parameters for managing the array field select.
 * @param {IJbSelectFieldArray | undefined} [params.fieldArray] - An optional field array configuration with keys to access the field values.
 * @param {IJbOption[]} params.options - The current list of options to be filtered.
 * @param {React.Dispatch<React.SetStateAction<IJbOption[]>>} params.setOptions - The function to update the options state.
 * @param {string | string[]} params.valueAlreadySelectedInOtherDropDowns - The current selected value(s) in the select field.
 *
 * @returns {void} - This hook doesn't return anything; it updates the `options` state using `setOptions`.
 *
 **/

const useManageArrayFieldSelect = ({
	fieldArray,
	options,
	setOptions,
	valueAlreadySelectedInOtherDropDowns
}: {
	fieldArray?: IJbSelectFieldArray;
	options: IJbOption[];
	setOptions: React.Dispatch<React.SetStateAction<IJbOption[]>>;
	valueAlreadySelectedInOtherDropDowns: string | string[];
}): void => {
	const {watch} = useFormContext();
	const {fieldArrayKey, targetedKey} = fieldArray || {};
	const watchedFieldArrayKey: {[key: string]: string}[] = fieldArrayKey
		? watch(fieldArrayKey)
		: [];

	const getTargetedFieldArrayValue = (): string[] => {
		return fieldArray
			? watchedFieldArrayKey?.map(
				(fieldItem: {[key: string]: string}) =>
					fieldItem?.[targetedKey as string]
			)
			: [];
	};

	const targetedFieldArrayValue = getTargetedFieldArrayValue();

	function getOptionsWithoutAlreadySelectedOptions() {
		return options.filter(
			({id}) =>
				valueAlreadySelectedInOtherDropDowns === id ||
				!targetedFieldArrayValue.includes(id)
		);
	}

	const hasOptionsChanged = ({
		optionsWithoutAlreadySelectedOptions
	}: {
		optionsWithoutAlreadySelectedOptions: IJbOption[];
	}) => {
		return (
			optionsWithoutAlreadySelectedOptions.length !== options?.length ||
			!optionsWithoutAlreadySelectedOptions.every(
				({id}, index) => id === options?.[index]?.id
			)
		);
	};

	useEffect(() => {
		const optionsWithoutAlreadySelectedOptions =
			getOptionsWithoutAlreadySelectedOptions();

		// update the options when changed
		if (hasOptionsChanged({optionsWithoutAlreadySelectedOptions})) {
			setOptions(optionsWithoutAlreadySelectedOptions);
		}
	}, [targetedFieldArrayValue]);
};

export default useManageArrayFieldSelect;

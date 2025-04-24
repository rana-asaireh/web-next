import {IJbOption} from '@core/ui/components/models/input-base.interface';
import React, {useState} from 'react';
import {
	IHandleAddSelectedItemsToOptions,
	IHandleJbSelectMultipleOnChange,
	IHandleOptionSubmit,
	IJbSelectHookProps,
	IUpdateSelectedOptions,
	IUseJbSelect
} from '@/core/ui/components/jb-inputs/jb-select/models/jb-select.interface';
import {addUniqueOption} from '@core/utils/dropdown';

export const useJbSelect = ({
	initialOptions,
	initialValue,
	isMultipleSelect,
	onChange,
	onSearch,
	isLookup
}: IJbSelectHookProps): IUseJbSelect => {
	const isMultipleSelectValue = Array.isArray(initialValue);
	const [options, setOptions] = useState<IJbOption[]>(initialOptions ?? []);
	const [shouldFilterOnSearchValue, setShouldFilterOnSearchValue] =
		useState<boolean>(false);
	const [selectedOptionsValue, setSelectedOptionsValue] = useState<string[]>(
		initialValue
			? isMultipleSelectValue
				? initialValue
				: [initialValue]
			: []
	);
	const [selectedOptionsObject, setSelectedOptionsObject] = useState<
		IJbOption[]
	>([]);
	const [searchValue, setSearchValue] = useState('');

	const handleCreateNewDropDownOption = ({
		newOption
	}: {
		newOption: string;
	}): void => {
		const isOptionAlreadyExists = options.some(
			(option) => option.label === newOption
		);
		if (newOption && !isOptionAlreadyExists) {
			const newOptionObject: IJbOption = {
				id: newOption,
				value: newOption,
				label: newOption
			};
			setOptions((current) => [...current, newOptionObject]);
			updateSelectedOptions({
				value: [...selectedOptionsValue, newOption],
				isMultipleSelect
			});
		}
	};

	const handleClearSelectedOption = (): void => {
		updateSelectedOptions({value: [], isMultipleSelect});
		setSearchValue('');
		if (onSearch) {
			onSearch('');
		}
	};

	const handleSearchChange = ({
		event
	}: {
		event: React.ChangeEvent<HTMLInputElement>;
	}): void => {
		const currentValue = event.currentTarget.value;
		setSearchValue(currentValue);

		if (onSearch) {
			onSearch(currentValue);
		}
	};

	const handleOptionSubmit = ({
		selectedOption,
		multiselect
	}: IHandleOptionSubmit): void => {
		if (multiselect) {
			handleMultipleSelectOptionSubmit(selectedOption);
		} else {
			updateSelectedOptions({value: [selectedOption], isMultipleSelect});
		}
	};

	const handleMultipleSelectOptionSubmit = (selectedOption: string): void => {
		if (selectedOptionsValue.includes(selectedOption)) {
			handleRemoveOption({option: selectedOption});
		} else {
			updateSelectedOptions({
				value: [...selectedOptionsValue, selectedOption],
				isMultipleSelect
			});
		}
	};

	const handleRemoveOption = ({option}: {option?: string}): void => {
		const newSelectedOptions = selectedOptionsValue.filter(
			(selectedOption) => selectedOption !== option
		);
		setSelectedOptionsObject(
			selectedOptionsObject.filter(
				(selectedOption) => option !== selectedOption.id
			)
		);
		updateSelectedOptions({value: newSelectedOptions, isMultipleSelect});
	};

	const updateSelectedOptions = ({
		value,
		isMultipleSelect
	}: IUpdateSelectedOptions): void => {
		setSelectedOptionsValue(value);
		if (onChange) {
			onChange({
				value: isMultipleSelect
					? value.length
						? value
						: undefined
					: value[0]
			});
		}
	};

	const filteredOptions =
		!isLookup && shouldFilterOnSearchValue
			? options?.filter((option) =>
				(option?.label as string)
					?.toLowerCase()
					.includes(searchValue.toLowerCase())
			)
			: options;

	const shouldIncludeSelectedOption = ({
		multiselect,
		selectedOptions,
		value
	}: {
		multiselect: boolean;
		selectedOptions: IJbOption[];
		value: string | string[];
	}): IJbOption | undefined => {
		if (multiselect) {
			return selectedOptions?.find((option) => {
				return (value as string[])?.find(
					(valueOption) => valueOption === option?.value
				);
			});
		}

		return selectedOptions?.find((option) => option?.value === value);
	};

	const handleAddSelectedItemsToOptions = ({
		options,
		selectedOptionsObject,
		value,
		setSelectedOptionsObject,
		selectedOption
	}: IHandleAddSelectedItemsToOptions) => {
		const selectedOptionObject = addUniqueOption({
			selectOptions: options,
			additionalOptionToAdd: selectedOption,
			selectedOptionsObject
		});
		if (selectedOptionObject) {
			if (Array.isArray(value)) {
				setSelectedOptionsObject((prev) => [
					...prev,
					selectedOptionObject
				]);
			} else {
				setSelectedOptionsObject([selectedOptionObject]);
			}
		}
	};

	const handleJbSelectMultipleOnChange = ({
		setSearchValue,
		handleSearchChange,
		setShouldFilterOnSearchValue,
		event,
		combobox
	}: IHandleJbSelectMultipleOnChange) => {
		setShouldFilterOnSearchValue(true);
		handleSearchChange({event});
		setSearchValue(event.target.value);
		combobox.openDropdown();
		combobox.updateSelectedOptionIndex();
	};

	return {
		options,
		selectedOptionsValue,
		searchValue,
		filteredOptions,
		selectedOptionsObject,
		shouldFilterOnSearchValue,
		setSelectedOptionsObject,
		setOptions,
		setSelectedOptionsValue,
		setSearchValue,
		setShouldFilterOnSearchValue,
		handleCreateNewDropDownOption,
		handleClearSelectedOption,
		handleSearchChange,
		handleOptionSubmit,
		handleRemoveOption,
		updateSelectedOptions,
		shouldIncludeSelectedOption,
		handleAddSelectedItemsToOptions,
		handleJbSelectMultipleOnChange
	};
};

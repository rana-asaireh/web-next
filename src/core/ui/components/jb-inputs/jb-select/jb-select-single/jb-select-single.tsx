import React, {useEffect, useMemo} from 'react';
import {Center, Combobox, ComboboxStore, TextInput} from '@mantine/core';
import {IconX} from '@tabler/icons-react';
import {IJbSelect} from '../models/jb-select.interface';
import {useJbSelect} from '../hooks/use-select';
import {isRequiredField} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {IJbOption} from '@core/ui/components/models/input-base.interface';
import classes from './styles/jb-select-single.module.css';

const JbSelectSingle: React.FC<{
	schema: IJbSelect;
	value: string;
	combobox: ComboboxStore;
	options: IJbOption[];
	onChange?: React.Dispatch<
		React.SetStateAction<{value: string | string[] | undefined}>
	>;
	onSearch?: React.Dispatch<React.SetStateAction<string>>;
	setShouldFilterOnSearchValue: React.Dispatch<React.SetStateAction<boolean>>;
	handleClearSelectedOption: () => void;
}> = ({
	schema,
	value,
	combobox,
	options,
	onChange,
	onSearch,
	setShouldFilterOnSearchValue,
	handleClearSelectedOption
}) => {
	const {
		options: dropdownOptions,
		placeholder,
		disabled,
		error,
		clearable = true,
		label,
		size,
		radius,
		searchable = true,
		rightSection,
		lookup
	} = schema;

	const {
		searchValue,
		handleSearchChange,
		setSearchValue,
		setSelectedOptionsValue
	} = useJbSelect({
		initialOptions: dropdownOptions,
		initialValue: value,
		isMultipleSelect: !!schema?.multiselect,
		isLookup: !!lookup,
		onChange,
		onSearch
	});

	const isRequired = isRequiredField({validations: schema.validations});

	useEffect(() => {
		setSelectedOptionsValue([value]);
	}, [value]);

	const optionLabel = useMemo(
		() =>
			options?.find((dropdownOption) => dropdownOption.value === value)
				?.label as string,
		[value, options]
	);

	useEffect(() => {
		if (!combobox.dropdownOpened) {
			// Added || '' to handle case when country is selected the city should be cleared.
			setSearchValue(optionLabel || '');
		}
	}, [value, options]);

	return (
		<Combobox.DropdownTarget>
			<TextInput
				classNames={
					!searchable
						? {
							input: classes.nonSearchableCursorTextInput,
							label: classes.nonSearchableCursorTextInput
						}
						: undefined
				}
				label={label}
				placeholder={placeholder}
				size={size}
				radius={radius}
				readOnly={!searchable}
				value={searchValue}
				rightSection={
					<>
						{clearable && value?.length > 0 && (
							<IconX
								name="clear"
								className={disabled ? '' : 'cursor-pointer'}
								size={16}
								onClick={() =>
									!disabled && handleClearSelectedOption()
								}
							/>
						)}
						<Center
							onClick={() => !disabled && combobox.openDropdown()}
						>
							{rightSection ? rightSection : <Combobox.Chevron />}
						</Center>
					</>
				}
				disabled={disabled}
				error={error}
				withAsterisk={isRequired}
				onChange={(event) => {
					setShouldFilterOnSearchValue(true);
					handleSearchChange({event});
					setSearchValue(event.target.value);
					combobox.openDropdown();
					combobox.updateSelectedOptionIndex();
				}}
				onClick={() => combobox.openDropdown()}
				onFocus={() => combobox.openDropdown()}
				onBlur={() => {
					combobox.closeDropdown();
					setSearchValue(optionLabel || '');
				}}
			/>
		</Combobox.DropdownTarget>
	);
};

export default JbSelectSingle;

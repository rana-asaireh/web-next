import React from 'react';
import {Combobox, ComboboxStore, Pill, PillsInput, Stack} from '@mantine/core';
import {IconX} from '@tabler/icons-react';
import {IJbSelect} from '../models/jb-select.interface';
import {useJbSelect} from '../hooks/use-select';
import {isRequiredField} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {IJbOption} from '@core/ui/components/models/input-base.interface';
import {getMultipleSelectValues} from '@core/utils/dropdown';

const JbSelectMultiple: React.FC<{
	schema: IJbSelect;
	value: string | string[];
	combobox: ComboboxStore;
	options: IJbOption[];
	searchValue: string;
	selectedOptionsObject: IJbOption[];
	onChange?: React.Dispatch<
		React.SetStateAction<{value: string | string[] | undefined}>
	>;
	onSearch?: React.Dispatch<React.SetStateAction<string>>;
	setSearchValue: React.Dispatch<React.SetStateAction<string>>;
	handleRemoveOption: ({option}: {option?: string}) => void;
	setShouldFilterOnSearchValue: React.Dispatch<React.SetStateAction<boolean>>;
}> = ({
	schema,
	value,
	combobox,
	searchValue,
	selectedOptionsObject,
	onChange,
	onSearch,
	setSearchValue,
	handleRemoveOption,
	setShouldFilterOnSearchValue
}) => {
	const {
		options: dropdownOptions,
		placeholder,
		clearable = true,
		label,
		error,
		rightSection,
		disabled,
		lookup
	} = schema;

	const {
		selectedOptionsValue,
		handleClearSelectedOption,
		handleSearchChange,
		handleJbSelectMultipleOnChange
	} = useJbSelect({
		initialOptions: dropdownOptions,
		initialValue: value,
		isMultipleSelect: !!schema.multiselect,
		onChange,
		onSearch,
		isLookup: !!lookup
	});

	const isRequired = isRequiredField({validations: schema.validations});

	const multipleSelectValues = getMultipleSelectValues({
		selectedOptionsObject,
		value: value as string[],
		dropdownOptions
	});

	return (
		<Combobox.DropdownTarget>
			<PillsInput
				label={label}
				disabled={disabled}
				withAsterisk={isRequired}
				error={error}
				rightSection={
					<>
						{clearable && selectedOptionsValue?.length > 0 && (
							<IconX
								data-testid="clear-button"
								className={disabled ? '' : 'cursor-pointer'}
								size={16}
								onClick={() =>
									!disabled && handleClearSelectedOption()
								}
							/>
						)}
						{rightSection ? rightSection : <Combobox.Chevron />}
					</>
				}
				onClick={() => !disabled && combobox.openDropdown()}
			>
				<Stack gap="sm">
					{!!multipleSelectValues?.length && (
						<Pill.Group mb="sm">
							{multipleSelectValues?.map((option, index) => {
								return (
									<Pill
										key={`${option?.value}_${index}`}
										disabled={disabled}
										withRemoveButton={true}
										onRemove={() =>
											handleRemoveOption({
												option: option?.value
											})
										}
									>
										{option?.label}
									</Pill>
								);
							})}
						</Pill.Group>
					)}
					<Combobox.EventsTarget>
						<PillsInput.Field
							onFocus={() => combobox.openDropdown()}
							onBlur={() => {
								combobox.closeDropdown();
								setSearchValue('');
							}}
							value={searchValue}
							placeholder={placeholder}
							onChange={(event) => {
								handleJbSelectMultipleOnChange({
									setShouldFilterOnSearchValue,
									handleSearchChange,
									event,
									setSearchValue,
									combobox
								});
							}}
							onKeyDown={(event) => {
								if (
									event.key === 'Backspace' &&
									value?.length === 0
								) {
									event.preventDefault();
									handleRemoveOption({
										option: value[value.length - 1]
									});
								}
							}}
						/>
					</Combobox.EventsTarget>
				</Stack>
			</PillsInput>
		</Combobox.DropdownTarget>
	);
};

export default JbSelectMultiple;

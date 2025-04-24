import {
	IInputBase,
	IJbOption
} from '@core/ui/components/models/input-base.interface';
import {ILookupCallApi} from '@core/ui/components/jb-inputs/jb-lookup/models/lookup.interface';
import React from 'react';
import {ComboboxStore} from '@mantine/core';

export interface IJbSelectFieldArray {
	fieldArrayKey: string;
	targetedKey: string;
}

export interface IJbSelect extends IInputBase<string | string[] | null> {
	value?: string | string[] | null;
	options: IJbOption[];
	searchable?: boolean;
	clearable?: boolean;
	limit?: number;
	asyncData?: boolean;
	multiselect?: boolean;
	creatable?: boolean;
	searchPlaceholder?: string;
	createPlaceholder?: string;
	lookup?: ILookupCallApi;
	selectedOptions?: IJbOption[];
	fieldArray?: IJbSelectFieldArray;
}

export interface IJbSelectHookProps {
	initialOptions: IJbOption[];
	isMultipleSelect: boolean;
	initialValue: string | string[];
	isLookup: boolean;
	onChange?: React.Dispatch<
		React.SetStateAction<{value: string | string[] | undefined}>
	>;
	onSearch?: React.Dispatch<React.SetStateAction<string>>;
}

export interface IUpdateSelectedOptions {
	value: string[];
	isMultipleSelect: boolean;
}
export interface IHandleOptionSubmit {
	selectedOption: string;
	multiselect: boolean;
}

export interface IShouldTriggerApiToGetMissedSelectOptions {
	checkIfValueExistInGivenOptions: ({
		options,
		value
	}: {
		options?: IJbOption[];
		value: string | string[];
	}) => boolean | undefined;
	options: IJbOption[];
	value: string | string[];
	populatedSelectedOptionsFromApi: IJbOption[] | undefined;
}

export interface IUseJbSelect {
	options: IJbOption[];
	selectedOptionsValue: string[];
	searchValue: string;
	filteredOptions: IJbOption[];
	selectedOptionsObject: IJbOption[];
	shouldFilterOnSearchValue: boolean;
	setSelectedOptionsObject: React.Dispatch<React.SetStateAction<IJbOption[]>>;
	setOptions: React.Dispatch<React.SetStateAction<IJbOption[]>>;
	setSelectedOptionsValue: React.Dispatch<React.SetStateAction<string[]>>;
	setSearchValue: React.Dispatch<React.SetStateAction<string>>;
	setShouldFilterOnSearchValue: React.Dispatch<React.SetStateAction<boolean>>;
	handleCreateNewDropDownOption: ({newOption}: {newOption: string}) => void;
	handleClearSelectedOption: () => void;
	handleSearchChange: ({
		event
	}: {
		event: React.ChangeEvent<HTMLInputElement>;
	}) => void;
	handleOptionSubmit: ({
		selectedOption,
		multiselect
	}: IHandleOptionSubmit) => void;
	handleRemoveOption: ({option}: {option?: string}) => void;
	updateSelectedOptions: ({
		value,
		isMultipleSelect
	}: IUpdateSelectedOptions) => void;
	shouldIncludeSelectedOption: ({
		multiselect,
		selectedOptions,
		value
	}: {
		multiselect: boolean;
		selectedOptions: IJbOption[];
		value: string | string[];
	}) => IJbOption | undefined;
	handleAddSelectedItemsToOptions: ({
		options,
		selectedOptionsObject,
		value,
		setSelectedOptionsObject,
		selectedOption
	}: {
		options: IJbOption[];
		selectedOption: string;
		selectedOptionsObject: IJbOption[];
		value: string | string[];
		setSelectedOptionsObject: (
			value: ((prevState: IJbOption[]) => IJbOption[]) | IJbOption[]
		) => void;
	}) => void;
	handleJbSelectMultipleOnChange: ({
		setSearchValue,
		handleSearchChange,
		setShouldFilterOnSearchValue,
		event,
		combobox
	}: {
		setShouldFilterOnSearchValue: (
			value: ((prevState: boolean) => boolean) | boolean
		) => void;
		handleSearchChange: ({
			event
		}: {
			event: React.ChangeEvent<HTMLInputElement>;
		}) => void;
		event: React.ChangeEvent<HTMLInputElement>;
		setSearchValue: (
			value: ((prevState: string) => string) | string
		) => void;
		combobox: ComboboxStore;
	}) => void;
}

export interface IHandleAddSelectedItemsToOptions {
	options: IJbOption[];
	selectedOption: string;
	selectedOptionsObject: IJbOption[];
	value: string | string[];
	setSelectedOptionsObject: (
		value: ((prevState: IJbOption[]) => IJbOption[]) | IJbOption[]
	) => void;
}

export interface IHandleJbSelectMultipleOnChange {
	setShouldFilterOnSearchValue: (
		value: ((prevState: boolean) => boolean) | boolean
	) => void;
	handleSearchChange: ({
		event
	}: {
		event: React.ChangeEvent<HTMLInputElement>;
	}) => void;
	event: React.ChangeEvent<HTMLInputElement>;
	setSearchValue: (value: ((prevState: string) => string) | string) => void;
	combobox: ComboboxStore;
}

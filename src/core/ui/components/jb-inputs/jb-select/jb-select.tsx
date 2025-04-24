import React, {SetStateAction, useEffect} from 'react';
import {
	Combobox,
	Input,
	Stack,
	Text,
	ThemeIcon,
	useCombobox
} from '@mantine/core';
import {IJbSelect} from './models/jb-select.interface';
import {useJbSelect} from './hooks/use-select';
import DropdownOptions from './dropdown-options';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import JbSelectMultiple from './jb-select-multiple/jb-select-multiple';
import JbSelectSingle from './jb-select-single/jb-select-single';
import {IconListDetails} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {getUniqueOptions} from '@core/utils/dropdown';
import {useDebouncedCallback} from '@mantine/hooks';
import {DEBOUNCE_TIME_VALUE} from '@core/constants/general';
import useManageMissedSelectOptions from '@core/ui/components/jb-inputs/jb-select/hooks/use-manage-missed-select-options';
import JbSelectOptionsSkeleton from '@core/ui/components/jb-inputs/jb-select/jb-select-options-skeleton';
import useManageArrayFieldSelect from '@core/ui/components/jb-inputs/jb-select/hooks/use-manage-array-field-select';

const JbSelect: React.FC<{
	schema: IJbSelect;
	value: string | string[];
	isLoading: boolean;
	onChange?: React.Dispatch<
		React.SetStateAction<{value: string | string[] | undefined}>
	>;
	onSearch?: React.Dispatch<React.SetStateAction<string>>;
	onValueMissingFromOptions?: (newValue: string[]) => Promise<void>;
}> = ({
	schema,
	value,
	isLoading,
	onChange,
	onSearch,
	onValueMissingFromOptions
}) => {
	const combobox = useCombobox({
		onDropdownClose: () => {
			combobox.resetSelectedOption();
			setShouldFilterOnSearchValue(false);
			// Used to fetch default options on dropdown close.
			if (onSearch) {
				onSearch('');
			}
		}
	});
	const handleOnSearch = useDebouncedCallback(
		(event: SetStateAction<string>) => {
			if (onSearch) {
				onSearch(event);
			}
		},
		DEBOUNCE_TIME_VALUE
	);

	const {
		options: schemaOptions,
		description,
		creatable = false,
		multiselect = false,
		createPlaceholder,
		selectedOptions,
		lookup,
		fieldArray
	} = schema;

	const {
		options,
		selectedOptionsValue,
		filteredOptions,
		selectedOptionsObject,
		setSelectedOptionsObject,
		setOptions,
		searchValue,
		setSelectedOptionsValue,
		shouldFilterOnSearchValue,
		handleCreateNewDropDownOption,
		handleOptionSubmit,
		setShouldFilterOnSearchValue,
		setSearchValue,
		handleClearSelectedOption,
		shouldIncludeSelectedOption,
		handleRemoveOption,
		handleAddSelectedItemsToOptions
	} = useJbSelect({
		initialOptions: schemaOptions,
		initialValue: value,
		isMultipleSelect: multiselect,
		onChange,
		onSearch,
		isLookup: !!lookup
	});
	const {
		checkIfValueAreMissingFromSelectOptionsAndPopulatedSelectedOptionsFromApi,
		checkAndAddSelectedOptionsToSchemaOptions
	} = useManageMissedSelectOptions({});
	useManageArrayFieldSelect({
		setOptions,
		fieldArray,
		valueAlreadySelectedInOtherDropDowns: value,
		options
	});
	const t = useTranslations('core');

	useEffect(() => {
		if (schemaOptions)
			setOptions([
				...(Array.isArray(schemaOptions) ? schemaOptions : [])
			]);
	}, [schemaOptions]);

	useEffect(() => {
		const isMultipleSelectedOptions = Array.isArray(value);
		setSelectedOptionsValue(
			value ? (isMultipleSelectedOptions ? value : [value]) : []
		);
	}, [value]);

	useEffect(() => {
		if (schemaOptions)
			setOptions([
				...(Array.isArray(schemaOptions) ? schemaOptions : [])
			]);
	}, [schemaOptions]);

	useEffect(() => {
		if (
			selectedOptions?.length &&
			shouldIncludeSelectedOption({
				selectedOptions,
				value,
				multiselect
			}) &&
			!shouldFilterOnSearchValue
		) {
			const uniqueOptionsArray = getUniqueOptions({
				selectOptions: selectedOptions,
				additionalOptionsToAdd: selectedOptionsObject
			});
			setSelectedOptionsObject((prev) => [
				...prev,
				...uniqueOptionsArray
			]);
		}
	}, [selectedOptions, schemaOptions]);

	useEffect(() => {
		if (selectedOptionsObject?.length && !shouldFilterOnSearchValue) {
			checkAndAddSelectedOptionsToSchemaOptions({
				selectedOptionsObject,
				schemaOptions,
				setOptions,
				value
			});
		}
	}, [schemaOptions, selectedOptionsObject, value]);

	useEffect(() => {
		checkIfValueAreMissingFromSelectOptionsAndPopulatedSelectedOptionsFromApi(
			{
				options,
				value,
				populatedSelectedOptionsFromApi: selectedOptions,
				onValueMissingFromOptions
			}
		);
	}, [value, options]);

	const handleCreateInputKeyPress = ({
		event
	}: {
		event: React.KeyboardEvent<HTMLInputElement>;
	}) => {
		const createdOptionValue = event.currentTarget.value.trim();
		if (event.key === 'Enter' && createdOptionValue) {
			handleCreateNewDropDownOption({
				newOption: createdOptionValue
			});
			event.currentTarget.value = '';
		}
	};

	return (
		<Combobox
			store={combobox} // Store combobox state and functionality
			withinPortal={true}
			onOptionSubmit={(selectedOption) => {
				handleOptionSubmit({selectedOption, multiselect});
				handleAddSelectedItemsToOptions({
					options,
					selectedOption,
					selectedOptionsObject,
					value,
					setSelectedOptionsObject
				});
				setSearchValue('');
				combobox.toggleDropdown();
			}}
		>
			{multiselect ? (
				<JbSelectMultiple
					combobox={combobox}
					searchValue={searchValue}
					schema={schema}
					value={value}
					options={options}
					onChange={onChange}
					onSearch={handleOnSearch}
					setSearchValue={setSearchValue}
					handleRemoveOption={handleRemoveOption}
					selectedOptionsObject={selectedOptionsObject}
					setShouldFilterOnSearchValue={setShouldFilterOnSearchValue}
				></JbSelectMultiple>
			) : (
				<JbSelectSingle
					combobox={combobox}
					schema={schema}
					setShouldFilterOnSearchValue={setShouldFilterOnSearchValue}
					value={value as string}
					options={options}
					onChange={onChange}
					onSearch={handleOnSearch}
					handleClearSelectedOption={() => {
						handleClearSelectedOption();
						setSelectedOptionsObject([]);
					}}
				></JbSelectSingle>
			)}

			<Combobox.Dropdown>
				{creatable && (
					<Input
						placeholder={createPlaceholder}
						onKeyPress={(event) =>
							handleCreateInputKeyPress({event})
						}
					/>
				)}
				<Combobox.Options
					mah={150}
					style={{overflowY: 'auto', scrollbarWidth: 'thin'}}
				>
					{isLoading && (
						<JbSelectOptionsSkeleton
							isMultiSelect={multiselect}
						></JbSelectOptionsSkeleton>
					)}
					{!isLoading && (
						<>
							<DropdownOptions
								filteredOptions={filteredOptions}
								selectedOptions={selectedOptionsValue}
								multiselect={multiselect}
								handleOptionSubmit={handleOptionSubmit}
							/>
							{!filteredOptions?.length && (
								<Combobox.Empty>
									<Stack
										p="md"
										gap="xs"
										align="center"
										justify="center"
									>
										<ThemeIcon variant="subtle">
											<IconListDetails
												strokeOpacity={0.6}
												stroke={1.5}
											/>
										</ThemeIcon>
										<Text
											fs="14"
											c={LAYOUT_COLORS.SUB_HEADING}
										>
											{t('no_result_found')}
										</Text>
									</Stack>
								</Combobox.Empty>
							)}
						</>
					)}
				</Combobox.Options>
			</Combobox.Dropdown>
			{description && (
				<Text c={LAYOUT_COLORS.SUB_HEADING}>{description}</Text>
			)}
		</Combobox>
	);
};

export default JbSelect;

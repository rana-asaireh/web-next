import React, {
	ReactNode,
	SetStateAction,
	useCallback,
	useEffect,
	useState
} from 'react';
import {useFormContext} from 'react-hook-form';
import JbSelect from '../jb-select/jb-select';
import {IJbSelect} from '../jb-select/models/jb-select.interface';
import useLookupOptionsFormatter from './hooks/use-lookup-options-formatter';
import {getTargetedPropertyValue} from '@core/utils/other/object';
import {IJbOption} from '@core/ui/components/models/input-base.interface';
import useManageMissedSelectOptions from '@core/ui/components/jb-inputs/jb-select/hooks/use-manage-missed-select-options';
import {INPUT_PREFIX} from '@core/constants/inputs.constant';

const JbLookup: React.FC<{
	schema: IJbSelect;
	value: string | string[];
	onChange?: React.Dispatch<
		React.SetStateAction<{value: string | string[] | undefined}>
	>;
}> = ({schema, value, onChange}): ReactNode => {
	const {watch, getFieldState, getValues} = useFormContext();
	const [searchValue, setSearchValue] = useState('');
	const {memoizedOnValueMissingFromOptions, missingValueFromOption} =
		useManageMissedSelectOptions({
			apiKey: schema.lookup?.key,
			lookupType: schema.lookup?.type
		});
	const dependentKey = schema.lookup?.dependentKey;
	const dependentFieldValue = dependentKey ? watch(dependentKey) : undefined;
	const {options, isLoading} = useLookupOptionsFormatter({
		schema,
		dependentFieldValue,
		searchValue
	});

	const memoizedOnChange = useCallback(
		(newValue: SetStateAction<{value: string | string[] | undefined}>) => {
			if (onChange) {
				onChange(newValue);
			}
		},
		[onChange]
	);

	const memoizedOnSearch = useCallback(
		(newValue: SetStateAction<string>) => {
			setSearchValue(newValue);
		},
		[searchValue]
	);

	// Used to reset field when dependent field value is changed.
	// for example : when country is selected city should be empty.

	useEffect(() => {
		if (
			dependentKey &&
			(getFieldState(dependentKey).isDirty || !dependentFieldValue) &&
			onChange
		) {
			onChange({value: undefined});
			setSearchValue('');
		}
	}, [dependentFieldValue, dependentKey]);

	return (
		<JbSelect
			schema={{
				...schema,
				options: options || [],
				selectedOptions:
					(getTargetedPropertyValue({
						object: getValues(),
						path: `${schema.name}${INPUT_PREFIX.LOOKUP_INFO}`
					}) as IJbOption[]) || missingValueFromOption
			}}
			value={value}
			onChange={memoizedOnChange}
			onSearch={memoizedOnSearch}
			onValueMissingFromOptions={memoizedOnValueMissingFromOptions}
			isLoading={isLoading}
		/>
	);
};

export default React.memo(JbLookup);

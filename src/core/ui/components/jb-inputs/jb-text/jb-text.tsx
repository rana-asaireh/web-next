import React, {FocusEventHandler, useEffect, useState} from 'react';
import {TextInput} from '@mantine/core';
import {useDebouncedCallback} from '@mantine/hooks';
import {IJbTextInput} from './models/jb-text-input.interface';
import {isRequiredField} from '@core/utils/validations/schema-validations/form-schema.validation';
import {DEBOUNCE_TIME_VALUE} from '@core/constants/general';
import {IconX} from '@tabler/icons-react';
import {TEXT_LIMIT} from '@core/constants/validations.constant';

const JbText: React.FC<{
	schema: IJbTextInput;
	value: string;
	onChange?: React.Dispatch<
		React.SetStateAction<{value: string | undefined}>
	>;
	onBlur?: FocusEventHandler<HTMLInputElement> | undefined;
	onClick?: () => void;
}> = ({schema, value = undefined, onChange, onBlur, onClick}) => {
	const {
		size = 'md',
		label,
		placeholder,
		description,
		radius,
		leftSection,
		rightSection,
		disabled,
		error,
		isDebounced,
		clearable = false,
		textLimit = TEXT_LIMIT
	} = schema;
	const [inputValue, setInputValue] = useState(value || '');

	useEffect(() => {
		setInputValue(value || '');
	}, [value]);

	const handleDebouncedChange = useDebouncedCallback((value: string) => {
		handleChange(value);
	}, DEBOUNCE_TIME_VALUE);

	const handleChange = (value: string) => {
		if (onChange) {
			onChange({value});
		}
	};

	const handleClearText = () => {
		handleChange('');
	};

	const handleJbTextOnChange = isDebounced
		? handleDebouncedChange
		: handleChange;

	const isRequired = isRequiredField({validations: schema.validations});

	return (
		<TextInput
			label={label}
			placeholder={placeholder}
			value={inputValue} // Use local state for input value
			description={description}
			size={size}
			radius={radius}
			leftSection={leftSection}
			rightSection={
				clearable && value ? (
					<IconX
						className="cursor-pointer"
						size={18}
						onClick={handleClearText}
					/>
				) : (
					rightSection
				)
			}
			disabled={disabled}
			maxLength={textLimit}
			error={error}
			withAsterisk={isRequired}
			onClick={onClick}
			onBlur={onBlur}
			onChange={(event) => {
				setInputValue(event.target.value);
				handleJbTextOnChange(event.target.value);
			}}
		/>
	);
};

export default JbText;

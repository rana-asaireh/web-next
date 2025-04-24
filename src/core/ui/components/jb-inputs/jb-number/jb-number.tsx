import React, {FocusEventHandler} from 'react';
import {NumberInput} from '@mantine/core';
import {useDebouncedCallback} from '@mantine/hooks';
import {IJbNumberInput} from './models/jb-number-input.interface';
import {isRequiredField} from '@core/utils/validations/schema-validations/form-schema.validation';
import {DEBOUNCE_TIME_VALUE} from '@core/constants/general';
import {isNullable} from '@/core/utils/general';
import classes from './styles/jb-number.module.css';

const JbNumber: React.FC<{
	schema: IJbNumberInput;
	value: number;
	onChange?: React.Dispatch<
		React.SetStateAction<{value: number | string | undefined}>
	>;
	onBlur?: FocusEventHandler<HTMLInputElement> | undefined;
}> = ({schema, value, onChange, onBlur}) => {
	const {
		size = 'md',
		label,
		placeholder,
		description,
		radius,
		disabled,
		error,
		min,
		max = Number.MAX_SAFE_INTEGER,
		step,
		isDebounced,
		clampBehavior = 'strict',
		allowDecimal = false,
		hideControls,
		isContentCentered
	} = schema;

	const handleDebouncedChange = useDebouncedCallback(
		(value: number | string) => {
			handleChange(value);
		},
		DEBOUNCE_TIME_VALUE
	);

	const handleChange = (value: number | string | undefined) => {
		if (!(typeof value === 'string' && value !== '') && onChange) {
			onChange({value: isNullable({value}) ? undefined : value});
		}
	};

	const handleJbNumberOnChange = isDebounced
		? handleDebouncedChange
		: handleChange;

	const isRequired = isRequiredField({validations: schema.validations});
	const shouldAllowNegative = !(min && min >= 0);

	return (
		<NumberInput
			label={label}
			placeholder={placeholder}
			value={value}
			description={description}
			size={size}
			radius={radius}
			disabled={disabled}
			error={error}
			min={min}
			max={max}
			step={step}
			allowNegative={shouldAllowNegative}
			withAsterisk={isRequired}
			clampBehavior={clampBehavior}
			hideControls={hideControls}
			classNames={{input: isContentCentered ? classes.textCenter : ''}}
			onBlur={onBlur}
			allowDecimal={allowDecimal}
			onChange={handleJbNumberOnChange}
			allowLeadingZeros={false}
		/>
	);
};

export default JbNumber;

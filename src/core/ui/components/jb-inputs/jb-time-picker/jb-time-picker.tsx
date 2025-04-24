import React, {useRef} from 'react';
import {TimeInput} from '@mantine/dates';
import {IJbTimePickerInput} from './models/jb-time-picker.interface';
import '@mantine/dates/styles.css';
import {isRequiredField} from '@core/utils/validations/schema-validations/form-schema.validation';

const JbTimePicker: React.FC<{
	schema: IJbTimePickerInput;
	value: string | number | string[];
	onChange?: React.Dispatch<
		React.SetStateAction<{value: string | number | string[]}>
	>;
}> = ({schema, value = '', onChange}) => {
	const ref = useRef<HTMLInputElement>(null);

	const {
		label,
		description,
		error,
		size,
		radius,
		disabled,
		withSeconds = false,
		maxTime,
		minTime
	} = schema;

	const handleChange: React.ChangeEventHandler<HTMLInputElement> = (
		event
	) => {
		if (onChange) {
			onChange({value: event?.target?.value});
		}
	};

	const showTimePicker = () => {
		ref.current?.showPicker();
	};

	const isRequired = isRequiredField({validations: schema.validations});

	return (
		<TimeInput
			ref={ref}
			value={value}
			label={label}
			description={description}
			size={size}
			radius={radius}
			error={error}
			disabled={disabled}
			withAsterisk={isRequired}
			withSeconds={withSeconds}
			minTime={minTime}
			maxTime={maxTime}
			onClick={showTimePicker}
			onChange={handleChange}
		/>
	);
};

export default JbTimePicker;

import React from 'react';
import {IJbCheckbox} from '@core/ui/components/jb-inputs/jb-checkbox/models/jb-checkbox.interface';
import StandardCheckbox from '@core/ui/components/jb-inputs/jb-checkbox/standard-checkbox';
import CardCheckbox from '@core/ui/components/jb-inputs/jb-checkbox/card-checkbox';
import {isRequiredField} from '@core/utils/validations/schema-validations/form-schema.validation';
import IndeterminateCheckbox from './indeterminate-checkbox';

const JbCheckbox: React.FC<{
	schema: IJbCheckbox;
	value: string[];
	onChange?: React.Dispatch<React.SetStateAction<{value: string[]}>>;
}> = ({schema, value, onChange}) => {
	const {
		label,
		description,
		direction = 'column',
		spacing = 'md',
		options,
		radius = 'xs',
		size,
		error,
		isFilterInput = false,
		type = 'checkbox',
		checkboxSpan,
		validations,
		disabled,
		iconLabel,
		name
	} = schema;

	const isRequired = isRequiredField({validations});

	const handleChange = (value: string[]) => {
		if (onChange) {
			onChange({value});
		}
	};

	return (
		<>
			{type === 'checkbox' && (
				<StandardCheckbox
					value={value}
					isRequired={isRequired}
					error={error}
					onChange={handleChange}
					options={options}
					direction={direction}
					spacing={spacing}
					radius={radius}
					size={size}
					label={label}
					description={description}
					isFilterInput={isFilterInput}
					type={type}
					span={checkboxSpan}
					schemaDisabled={disabled}
				/>
			)}
			{type === 'cardCheckbox' && (
				<CardCheckbox
					label={label}
					isRequired={isRequired}
					value={value}
					error={error}
					onChange={handleChange}
					options={options}
					span={checkboxSpan}
					type={type}
					schemaDisabled={disabled}
				/>
			)}
			{type === 'indeterminateCheckbox' && (
				<IndeterminateCheckbox
					label={label}
					value={value}
					error={error}
					isRequired={isRequired}
					options={options}
					size={size}
					type={type}
					radius={radius}
					schemaDisabled={disabled}
					iconLabel={iconLabel}
					schemaName={name}
					onChange={handleChange}
				/>
			)}
		</>
	);
};

export default JbCheckbox;

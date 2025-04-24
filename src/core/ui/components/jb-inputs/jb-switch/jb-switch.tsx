import React from 'react';
import {Switch} from '@mantine/core';
import {IJbSwitch} from './models/jb-switch.interface';

const JbSwitch: React.FC<{
	schema: IJbSwitch;
	value: boolean;
	onChange?: React.Dispatch<React.SetStateAction<{value: boolean}>>;
}> = ({schema, value, onChange}) => {
	const {
		label,
		disabled,
		size = 'md',
		color,
		onLabel,
		offLabel,
		thumbIcon,
		labelPosition
	} = schema;

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		if (onChange) {
			onChange({value: event.currentTarget.checked});
		}
	};

	return (
		<Switch
			label={label}
			checked={value}
			disabled={disabled}
			size={size}
			color={color}
			onLabel={onLabel}
			offLabel={offLabel}
			labelPosition={labelPosition}
			thumbIcon={thumbIcon}
			onChange={handleChange}
		/>
	);
};

export default JbSwitch;

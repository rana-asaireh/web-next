import React from 'react';
import {IJbRadio} from './models/jb-radio.interface';
import StandardRadio from './standard-radio';
import CardRadio from './card-radio';

const JbRadio: React.FC<{
	schema: IJbRadio;
	value: string;
	onChange?: React.Dispatch<React.SetStateAction<{value: string}>>;
}> = ({schema, value, onChange}) => {
	const {type = 'radio'} = schema;

	const handleChange = (value: string) => {
		if (onChange) {
			onChange({value});
		}
	};

	return (
		<>
			{type == 'radio' && (
				<StandardRadio
					schema={{...schema}}
					value={value}
					onChange={handleChange}
				/>
			)}
			{type == 'radioCard' && (
				<CardRadio
					schema={{...schema}}
					value={value}
					onChange={handleChange}
				/>
			)}
		</>
	);
};

export default JbRadio;

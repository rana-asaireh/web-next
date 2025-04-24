import React from 'react';
import {Radio, Flex} from '@mantine/core';
import {IJbRadio} from './models/jb-radio.interface';
import {IJbOption} from '@core/ui/components/models/input-base.interface';
import {isRequiredField} from '@core/utils/validations/schema-validations/form-schema.validation';

const StandardRadio: React.FC<{
	schema: IJbRadio;
	value: string;
	onChange?: (value: string) => void;
}> = ({schema, value, onChange}) => {
	const {
		label,
		description,
		direction = 'column',
		spacing = 'md',
		options,
		size,
		error,
		disabled
	} = schema;

	const isRequired = isRequiredField({validations: schema.validations});

	return (
		<Radio.Group
			value={value}
			error={error}
			onChange={onChange}
			withAsterisk={isRequired}
			label={label}
			description={description}
		>
			<Flex direction={direction} gap={spacing}>
				{options?.map(({id, value, label}: IJbOption) => (
					<Radio
						key={id}
						value={value}
						label={label}
						size={size}
						disabled={disabled}
					/>
				))}
			</Flex>
		</Radio.Group>
	);
};

export default StandardRadio;

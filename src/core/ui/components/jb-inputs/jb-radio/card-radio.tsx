import React from 'react';
import {Radio, Flex} from '@mantine/core';
import {IJbRadio} from './models/jb-radio.interface';
import {IJbOption} from '@core/ui/components/models/input-base.interface';
import {isRequiredField} from '@core/utils/validations/schema-validations/form-schema.validation';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import classes from './styles/jb-radio.module.css';

const CardRadio: React.FC<{
	schema: IJbRadio;
	value: string;
	onChange?: (value: string) => void;
}> = ({schema, value, onChange}) => {
	const {
		label,
		description,
		spacing = 'md',
		options,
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
			<Flex direction={{xs: 'column', lg: 'row'}} gap={spacing}>
				{options?.map(({id, value, label}: IJbOption) => (
					<Radio.Card
						key={id}
						value={value}
						disabled={disabled}
						radius="sm"
						bg={LAYOUT_COLORS.LIGHT_COLOR_INFO_BG}
						classNames={{card: classes.radioCardChecked}}
					>
						<Flex
							wrap="nowrap"
							justify="center"
							align="center"
							p="md"
						>
							{label}
						</Flex>
					</Radio.Card>
				))}
			</Flex>
		</Radio.Group>
	);
};

export default CardRadio;

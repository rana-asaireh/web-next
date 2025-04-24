import React from 'react';
import {Textarea, Text, Box} from '@mantine/core';
import {IJbTextAreaInput} from './models/jb-text-area.interface';
import {isRequiredField} from '@core/utils/validations/schema-validations/form-schema.validation';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';

const JbTextAreaInput: React.FC<{
	schema: IJbTextAreaInput;
	value: string;
	onChange?: React.Dispatch<React.SetStateAction<{value: string}>>;
}> = ({schema, value = '', onChange}) => {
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
		minRows,
		maxRows,
		autosize,
		resize,
		maxCharacter,
		showCounter
	} = schema;

	const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
		if (onChange) {
			onChange({value: event.target.value});
		}
	};

	const isRequired = isRequiredField({validations: schema.validations});

	const counterCharacter = `${value?.length}/${maxCharacter}`;

	return (
		<Box pos="relative" mb={showCounter ? 'md' : 'unset'}>
			<Textarea
				label={label}
				placeholder={placeholder}
				value={value}
				description={description}
				size={size}
				radius={radius}
				leftSection={leftSection}
				rightSection={rightSection}
				disabled={disabled}
				error={error}
				minRows={minRows}
				rows={minRows}
				maxRows={maxRows}
				withAsterisk={isRequired}
				autosize={autosize}
				resize={resize}
				onChange={handleChange}
			/>
			{showCounter && maxCharacter && (
				<Box pos="absolute" bottom={error ? '0' : 'unset'} w="100%">
					<Text
						size="xs"
						ta="end"
						c={LAYOUT_COLORS.SUB_HEADING}
						mt="xs"
					>
						{counterCharacter}
					</Text>
				</Box>
			)}
		</Box>
	);
};

export default JbTextAreaInput;

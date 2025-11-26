import React, {memo, ReactNode} from 'react';
import {Stack} from '@mantine/core';
import InputBuilderChoicesItem from './input-builder-choices-item';
import {IInputBuilderChoicesListProps} from '@settings/_lib/models/input-builder/input-builder.interface';

const InputBuilderChoicesList = ({
	fields,
	prefixedFieldName,
	remove
}: IInputBuilderChoicesListProps): ReactNode => {
	return (
		<Stack gap="lg">
			{fields.map((field, index) => (
				<InputBuilderChoicesItem
					key={field.id}
					field={field}
					fieldPrefix={`${prefixedFieldName}.${index}`}
					onRemove={() => remove(index)}
					showRemoveButton={fields.length > 1}
				/>
			))}
		</Stack>
	);
};

export default memo(InputBuilderChoicesList);

import React, {ReactNode} from 'react';
import {Stack} from '@mantine/core';
import {IKbOption} from '@bloovo/web-core/ui';
import InputBuilderInputTypeDropdown from './input-builder-input-type-dropdown';
import {IInputBuilderSchema} from '@settings/_lib/models/input-builder/input-builder.interface';
import InputBuilderDynamicInputRenderer from './input-builder-dynamic-input-renderer';

const InputBuilderForm = ({
	inputBuilderSchema,
	inputTypesOptions
}: {
	inputBuilderSchema: IInputBuilderSchema;
	inputTypesOptions?: IKbOption[];
}): ReactNode => {
	return (
		<Stack>
			<InputBuilderInputTypeDropdown
				inputTypesOptions={inputTypesOptions}
			/>
			<InputBuilderDynamicInputRenderer
				inputBuilderSchema={inputBuilderSchema}
			/>
		</Stack>
	);
};

export default InputBuilderForm;

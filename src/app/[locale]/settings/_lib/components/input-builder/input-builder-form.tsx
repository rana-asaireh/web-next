import React, {ReactNode} from 'react';
import {Stack} from '@mantine/core';
import InputBuilderInputTypeDropdown from '@settings/_lib/components/input-builder/input-builder-input-type-dropdown';
import {IInputBuilderSchema} from '@settings/_lib/models/input-builder/input-builder.interface';
import InputBuilderDynamicInputRenderer from '@settings/_lib/components/input-builder/input-builder-dynamic-input-renderer';

const InputBuilderForm = ({
	inputBuilderSchema
}: {
	inputBuilderSchema: IInputBuilderSchema;
}): ReactNode => {
	return (
		<Stack>
			<InputBuilderInputTypeDropdown
				inputBuilderSchema={inputBuilderSchema}
			/>
			<InputBuilderDynamicInputRenderer
				inputBuilderSchema={inputBuilderSchema}
			/>
		</Stack>
	);
};

export default InputBuilderForm;

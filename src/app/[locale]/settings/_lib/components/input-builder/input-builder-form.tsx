import React, {memo, ReactNode} from 'react';
import {Stack} from '@mantine/core';
import InputBuilderInputTypeDropdown from '@settings/_lib/components/input-builder/input-builder-input-type-dropdown';
import {IInputBuilderSchema} from '@settings/_lib/models/input-builder/input-builder.interface';
import InputBuilderDynamicInputRenderer from '@settings/_lib/components/input-builder/input-builder-dynamic-input-renderer';

const InputBuilderForm = ({
	inputBuilderSchema,
	fieldNamePrefix
}: {
	inputBuilderSchema: IInputBuilderSchema;
	fieldNamePrefix?: string;
}): ReactNode => {
	return (
		<Stack h="100%">
			<InputBuilderInputTypeDropdown
				inputBuilderSchema={inputBuilderSchema}
				fieldNamePrefix={fieldNamePrefix}
			/>
			<InputBuilderDynamicInputRenderer
				inputBuilderSchema={inputBuilderSchema}
				fieldNamePrefix={fieldNamePrefix}
			/>
		</Stack>
	);
};

export default memo(InputBuilderForm, (prevProps, nextProps) => {
	return prevProps.fieldNamePrefix === nextProps.fieldNamePrefix;
});

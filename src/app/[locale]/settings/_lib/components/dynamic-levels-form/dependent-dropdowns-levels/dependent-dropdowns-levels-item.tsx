import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useFormContext} from 'react-hook-form';
import React from 'react';

export const DependentDropdownsLevelsItem = ({
	itemSchema,
	previousSchemaName,
	index,
	resetDependentFields
}: {
	itemSchema: InputSchema;
	previousSchemaName: string | null;
	index: number;
	resetDependentFields: ({index}: {index: number}) => void;
}): React.ReactElement => {
	const {getValues} = useFormContext();
	const isFieldDisabled = () => {
		if (!previousSchemaName) return false;
		const value = getValues(previousSchemaName);

		return !value;
	};

	return (
		<KbInputsRenderer
			onInputChange={() => resetDependentFields({index})}
			inputSchema={{...itemSchema, disabled: isFieldDisabled()}}
			key={itemSchema.name}
		/>
	);
};

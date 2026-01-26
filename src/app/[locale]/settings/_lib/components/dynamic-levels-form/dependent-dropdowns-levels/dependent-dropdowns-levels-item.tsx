import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useFormContext} from 'react-hook-form';
import React from 'react';

export const DependentDropdownsLevelsItem = ({
	schema,
	previousSchema,
	index,
	resetDependentFields
}: {
	schema: InputSchema;
	previousSchema: InputSchema;
	index: number;
	resetDependentFields: ({index}: {index: number}) => void;
}): React.ReactElement => {
	const {getValues} = useFormContext();
	const isFieldDisabled = () => {
		if (!previousSchema) return false;
		const value = getValues(previousSchema?.name);

		return !value;
	};

	return (
		<KbInputsRenderer
			onInputChange={() => resetDependentFields({index})}
			inputSchema={{...schema, disabled: isFieldDisabled()}}
			key={schema.name}
		/>
	);
};

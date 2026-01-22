import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import React from 'react';
import {useFormContext} from 'react-hook-form';

export const SalaryScaleLevelsItem = ({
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

import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import React from 'react';
import {useDependentDropdownsLevels} from '@settings/_lib/hooks/dynamic-levels-form/dependent-dropdowns-levels/use-dependent-dropdowns-levels';

export const DependentDropdownsLevelsItem = ({
	itemSchema,
	previousSchemaName,
	index
}: {
	itemSchema: InputSchema;
	previousSchemaName?: string | null;
	index: number;
}): React.ReactElement => {
	const {resetDependentFields, isFieldDisabled} = useDependentDropdownsLevels({previousSchemaName});

	return (
		<KbInputsRenderer
			onInputChange={() => resetDependentFields({index})}
			inputSchema={{...itemSchema, disabled: isFieldDisabled()}}
			key={itemSchema.name}
		/>
	);
};

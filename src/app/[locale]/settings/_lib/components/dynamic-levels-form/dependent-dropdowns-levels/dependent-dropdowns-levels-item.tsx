import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import React from 'react';
import {useDependentDropdownsLevels} from '@settings/_lib/hooks/dynamic-levels-form/dependent-dropdowns-levels/use-dependent-dropdowns-levels';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {isNullable} from '@bloovo/web-core/utils';

export const DependentDropdownsLevelsItem = ({
	itemSchema,
	currentFieldIndex,
	dependentDropdownsData
}: {
	itemSchema: InputSchema;
	currentFieldIndex: number;
	dependentDropdownsData?: IDependentDropdownsItem[];
}): React.ReactElement => {
	const {resetDependentFields, valueOfPreviousField} = useDependentDropdownsLevels({
		dependentDropdownsData,
		currentFieldIndex
	});

	return (
		<KbInputsRenderer
			onInputChange={() => resetDependentFields({currentFieldIndex})}
			inputSchema={{...itemSchema, disabled: isNullable({value: valueOfPreviousField})}}
			key={itemSchema.name}
		/>
	);
};

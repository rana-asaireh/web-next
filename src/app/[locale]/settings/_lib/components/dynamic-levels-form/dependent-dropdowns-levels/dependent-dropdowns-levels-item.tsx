import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import React from 'react';
import {useDependentDropdownsLevels} from '@settings/_lib/hooks/dynamic-levels-form/dependent-dropdowns-levels/use-dependent-dropdowns-levels';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {isNullable} from '@bloovo/web-core/utils';

export const DependentDropdownsLevelsItem = ({
	itemSchema,
	index,
	dependentDropdownsData
}: {
	itemSchema: InputSchema;
	index: number;
	dependentDropdownsData?: IDependentDropdownsItem[];
}): React.ReactElement => {
	const {resetDependentFields, valueOfPreviousField} = useDependentDropdownsLevels({
		dependentDropdownsData,
		index
	});

	return (
		<KbInputsRenderer
			onInputChange={() => resetDependentFields({index})}
			inputSchema={{...itemSchema, disabled: isNullable({value: valueOfPreviousField})}}
			key={itemSchema.name}
		/>
	);
};

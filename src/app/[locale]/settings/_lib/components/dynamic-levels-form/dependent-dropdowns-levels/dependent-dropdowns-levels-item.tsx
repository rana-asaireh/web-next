import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import React from 'react';
import {useDependentDropdownsLevels} from '@settings/_lib/hooks/dynamic-levels-form/dependent-dropdowns-levels/use-dependent-dropdowns-levels';
import {
	IDependentDropdownsItem,
	onLevelChangeType
} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {isNullable} from '@bloovo/web-core/utils';

export const DependentDropdownsLevelsItem = ({
	itemSchema,
	currentFieldIndex,
	dependentDropdownsData,
	inputSchemaNamePrefix = '',
	dataAccessorForInputName,
	onLevelChange
}: {
	itemSchema: InputSchema;
	currentFieldIndex: number;
	dependentDropdownsData?: IDependentDropdownsItem[];
	inputSchemaNamePrefix?: string;
	dataAccessorForInputName: string;
	onLevelChange?: onLevelChangeType;
}): React.ReactElement => {
	const {resetDependentFields, valueOfPreviousField} = useDependentDropdownsLevels({
		dependentDropdownsData,
		currentFieldIndex,
		inputSchemaNamePrefix,
		dataAccessorForInputName
	});

	const onChange = ({inputName}: {inputName: string}) => {
		resetDependentFields({currentFieldIndex});
		onLevelChange?.({inputName, level: dependentDropdownsData?.[currentFieldIndex]});
	};

	return (
		<KbInputsRenderer
			onInputChange={({inputName}) => onChange({inputName})}
			inputSchema={{...itemSchema, disabled: isNullable({value: valueOfPreviousField})}}
			key={itemSchema.name}
		/>
	);
};

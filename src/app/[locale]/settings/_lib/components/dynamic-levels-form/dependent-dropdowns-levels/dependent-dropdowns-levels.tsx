import {ReactNode} from 'react';
import {DependentDropdownsLevelsItem} from '@settings/_lib/components/dynamic-levels-form/dependent-dropdowns-levels/dependent-dropdowns-levels-item';
import {
	IDependentDropdownsItem,
	onLevelChangeType
} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {useDependentDropdownsLevels} from '@settings/_lib/hooks/dynamic-levels-form/dependent-dropdowns-levels/use-dependent-dropdowns-levels';

const DependentDropdownsLevels = ({
	dependentDropdownsData,
	dataAccessorForInputName = 'name',
	inputSchemaNamePrefix = '',
	onLevelChange
}: {
	dependentDropdownsData: IDependentDropdownsItem[];
	inputSchemaNamePrefix?: string;
	onLevelChange?: onLevelChangeType;
	dataAccessorForInputName?: string;
}): ReactNode => {
	const {levelSchemas} = useDependentDropdownsLevels({
		dependentDropdownsData,
		inputSchemaNamePrefix,
		dataAccessorForInputName
	});

	return (
		<>
			{levelSchemas.map((schema, index) => (
				<DependentDropdownsLevelsItem
					itemSchema={schema}
					currentFieldIndex={index}
					key={schema.name}
					dependentDropdownsData={dependentDropdownsData}
					onLevelChange={onLevelChange}
					inputSchemaNamePrefix={inputSchemaNamePrefix}
					dataAccessorForInputName={dataAccessorForInputName}
				/>
			))}
		</>
	);
};

export default DependentDropdownsLevels;

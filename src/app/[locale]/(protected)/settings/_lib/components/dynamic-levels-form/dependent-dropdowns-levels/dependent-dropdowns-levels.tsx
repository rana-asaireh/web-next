import {ReactNode} from 'react';
import {DependentDropdownsLevelsItem} from '@settings/_lib/components/dynamic-levels-form/dependent-dropdowns-levels/dependent-dropdowns-levels-item';
import {
	IDependentDropdownsItem,
	onLevelChangeType
} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {useDependentDropdownsLevels} from '@settings/_lib/hooks/dynamic-levels-form/dependent-dropdowns-levels/use-dependent-dropdowns-levels';

const DependentDropdownsLevels = ({
	dependentDropdownsData,
	//the level attribute key that i want its value to be as key
	//for example " if valueAttribute = "_id" then the key will be its value
	valueAttribute = 'name',
	levelsGroupName = '', //payload attribute to group the levels dynamically
	onLevelChange
}: {
	dependentDropdownsData: IDependentDropdownsItem[];
	levelsGroupName?: string;
	onLevelChange?: onLevelChangeType;
	valueAttribute?: string;
}): ReactNode => {
	const {levelSchemas} = useDependentDropdownsLevels({
		dependentDropdownsData,
		levelsGroupName,
		valueAttribute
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
					levelsGroupName={levelsGroupName}
					valueAttribute={valueAttribute}
				/>
			))}
		</>
	);
};

export default DependentDropdownsLevels;

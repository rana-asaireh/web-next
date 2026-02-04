import {ReactNode} from 'react';
import {DependentDropdownsLevelsItem} from '@settings/_lib/components/dynamic-levels-form/dependent-dropdowns-levels/dependent-dropdowns-levels-item';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {useDependentDropdownsLevels} from '@settings/_lib/hooks/dynamic-levels-form/dependent-dropdowns-levels/use-dependent-dropdowns-levels';

const DependentDropdownsLevels = ({
	dependentDropdownsData
}: {
	dependentDropdownsData: IDependentDropdownsItem[];
}): ReactNode => {
	const {levelSchemas} = useDependentDropdownsLevels({dependentDropdownsData});

	return (
		<>
			{levelSchemas.map((schema, index) => (
				<DependentDropdownsLevelsItem
					itemSchema={schema}
					currentFieldIndex={index}
					key={schema.name}
					dependentDropdownsData={dependentDropdownsData}
				/>
			))}
		</>
	);
};

export default DependentDropdownsLevels;

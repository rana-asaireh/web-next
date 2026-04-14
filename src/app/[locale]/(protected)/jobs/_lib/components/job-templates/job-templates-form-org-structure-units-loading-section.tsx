import {SimpleGrid, Skeleton} from '@mantine/core';
import {ReactNode} from 'react';

const JobTemplatesFormOrgStructureUnitsLoadingSection = (): ReactNode => {
	return (
		<SimpleGrid cols={{base: 12, md: 3}}>
			<Skeleton h={43} />
			<Skeleton h={43} />
			<Skeleton h={43} />
		</SimpleGrid>
	);
};

export default JobTemplatesFormOrgStructureUnitsLoadingSection;

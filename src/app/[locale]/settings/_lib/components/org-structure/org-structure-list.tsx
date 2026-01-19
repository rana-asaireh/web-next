'use client';

import {ReactNode} from 'react';
import useOrgStructure from '@settings/_lib/hooks/org-structure/use-org-structure';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {SimpleGrid} from '@mantine/core';
import OrgStructureItem from './org-structure-item';
import OrgStructureListHeader from './org-structure-list-header';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import OrgStructureListLoading from './org-structure-list-loading';

const OrgStructureList = (): ReactNode => {
	const {orgStructures, isLoading} = useOrgStructure();

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			totalDocs={orgStructures?.docs?.length}
			page={orgStructures?.page}
			pages={orgStructures?.totalPages}
			numberOfCards={30}
			span={{base: 12, sm: 6, lg: 4}}
			searchResetConfig={{
				keepQueryParams: ['status'],
				keysToRevalidate: [ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE]
			}}
			searchCustomConfigs={{
				customSearchKey: 'name'
			}}
			headerSecondaryChildren={<OrgStructureListHeader />}
			contentLoading={<OrgStructureListLoading />}
		>
			{!!orgStructures?.docs?.length && (
				<SimpleGrid spacing="sm" cols={1}>
					{orgStructures.docs.map((item) => (
						<OrgStructureItem key={item._id} organization={item} />
					))}
				</SimpleGrid>
			)}
		</KbPrimaryListLayout>
	);
};

export default OrgStructureList;

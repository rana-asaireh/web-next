'use client';

import {ReactNode} from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {SimpleGrid} from '@mantine/core';
import OrgStructureItem from './org-structure-item';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import OrganizationSettingsListLoading from './organization-settings-list-loading';
import OrganizationSettingsListHeader from './organization-settings-list-header';
import useOrganizationSettings from '@settings/_lib/hooks/organization-settings/use-organization-settings';

const OrgStructureList = (): ReactNode => {
	const {orgStructures, isLoading} = useOrganizationSettings();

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
			headerSecondaryChildren={<OrganizationSettingsListHeader />}
			contentLoading={<OrganizationSettingsListLoading />}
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

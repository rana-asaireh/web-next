import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SimpleGrid} from '@mantine/core';
import DependentDropdownsLevels from '@settings/_lib/components/dynamic-levels-form/dependent-dropdowns-levels/dependent-dropdowns-levels';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {IOrgStructure} from '@settings/_lib/models/org-structure/org-structure.interface';
import {ReactNode} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import JobTemplatesFormOrgStructureUnitsLoadingSection from './job-templates-form-org-structure-units-loading-section';

const JobTemplatesFormOrgStructureUnitsSection = (): ReactNode => {
	const selectedOrgStructure = useWatch({name: 'org_structure'});
	const {data = {levels: []}, isLoading} = useKbFetch<IOrgStructure>({
		url: `/org-structures/${selectedOrgStructure}`,
		shouldHitApi: !!selectedOrgStructure
	});
	const {reset, getValues} = useFormContext();

	const orgStructureLevels = data?.levels;

	return !selectedOrgStructure ? null : isLoading ? (
		<JobTemplatesFormOrgStructureUnitsLoadingSection />
	) : (
		<SimpleGrid cols={{base: 1, md: 2, lg: 1, xl: 3}}>
			<DependentDropdownsLevels
				onLevelChange={({level}) => {
					if (!level) return;
					reset({
						...getValues(),
						hiring_managers: {
							...getValues().hiring_managers,
							[level._id]: []
						},
						business_partners: {
							...getValues().business_partners,
							[level._id]: []
						},
						approvers: {
							...getValues().approvers,
							[level._id]: []
						}
					});
				}}
				inputSchemaNamePrefix="org_structure_units"
				dataAccessorForInputName="_id"
				dependentDropdownsData={orgStructureLevels as IDependentDropdownsItem[]}
			/>
		</SimpleGrid>
	);
};

export default JobTemplatesFormOrgStructureUnitsSection;

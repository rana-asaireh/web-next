import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SimpleGrid} from '@mantine/core';
import DependentDropdownsLevels from '@settings/_lib/components/dynamic-levels-form/dependent-dropdowns-levels/dependent-dropdowns-levels';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {IOrgStructure} from '@settings/_lib/models/org-structure/org-structure.interface';
import {ReactNode} from 'react';
import {useFormContext, useWatch} from 'react-hook-form';
import JobTemplatesFormOrgStructureUnitsLoadingSection from './job-templates-form-org-structure-units-loading-section';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';

const JobTemplatesFormOrgStructureUnitsSection = (): ReactNode => {
	const selectedOrgStructure = useWatch({name: 'org_structure'});
	const {data = {levels: []}, isLoading} = useKbFetch<IOrgStructure>({
		url: `/org-structures/${selectedOrgStructure}`,
		shouldHitApi: !!selectedOrgStructure
	});
	const {setValue} = useFormContext();
	const orgStructureLevels = data?.levels;
	const handleLevelChange = ({level}: {level?: IDependentDropdownsItem}) => {
		if (!level) return;
		[
			FIXED_ROLES_KEYS.HIRING_MANAGER.pluralKey,
			FIXED_ROLES_KEYS.BUSINESS_PARTNER.pluralKey,
			FIXED_ROLES_KEYS.APPROVER.pluralKey
		].forEach((field) => setValue(`${field}.${level._id}`, ''));
	};

	return !selectedOrgStructure ? null : isLoading ? (
		<JobTemplatesFormOrgStructureUnitsLoadingSection />
	) : (
		<SimpleGrid cols={{base: 1, md: 2, lg: 1, xl: 3}}>
			<DependentDropdownsLevels
				onLevelChange={handleLevelChange}
				levelsGroupName="org_structure_units"
				valueAttribute="_id"
				dependentDropdownsData={orgStructureLevels as IDependentDropdownsItem[]}
			/>
		</SimpleGrid>
	);
};

export default JobTemplatesFormOrgStructureUnitsSection;

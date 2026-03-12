import {Box, Divider} from '@mantine/core';
import React, {ReactNode} from 'react';
import {useWatch} from 'react-hook-form';
import JobTemplatesFormAdminRoleItem from './job-templates-form-admin-role-item';
import {IOrgStructure} from '@settings/_lib/models/org-structure/org-structure.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import JobTemplatesFormRecruitersInput from './job-templates-form-admin-recruiters-input';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';

const JobTemplatesFormAdminRolesSection = (): ReactNode => {
	const selectedOrgStructure = useWatch({name: 'org_structure'});
	const {settings} = useWebsiteSettings();
	const {data = {levels: []}, isLoading} = useKbFetch<IOrgStructure>({
		url: ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE_BY_ID(selectedOrgStructure),
		shouldHitApi: !!selectedOrgStructure
	});
	const shouldHideSection = !selectedOrgStructure || isLoading || !data.levels.length;

	return shouldHideSection ? null : (
		<>
			{[
				FIXED_ROLES_KEYS.HIRING_MANAGER.pluralKey,
				FIXED_ROLES_KEYS.BUSINESS_PARTNER.pluralKey,
				FIXED_ROLES_KEYS.APPROVER.pluralKey
			].map((role) => {
				if (role === FIXED_ROLES_KEYS.BUSINESS_PARTNER.pluralKey && !settings?.enable_business_partner) {
					return null;
				}

				return (
					<React.Fragment key={`role-fragment-${role}`}>
						<Divider mt="sm" />
						<Box p="md">
							<JobTemplatesFormAdminRoleItem role={role} organizationStructureLevels={data.levels} />
						</Box>
					</React.Fragment>
				);
			})}
			<JobTemplatesFormRecruitersInput />
		</>
	);
};

export default JobTemplatesFormAdminRolesSection;

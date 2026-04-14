import {SimpleGrid, Stack, Title} from '@mantine/core';
import {IOrgLevel} from '@settings/_lib/models/org-structure/org-structure.interface';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import JobTemplatesFormAdminRoleItemLevelInputSection from './job-templates-form-admin-role-item-level-input';

const JobTemplatesFormAdminRoleItem = ({
	role,
	organizationStructureLevels
}: {
	role: string;
	organizationStructureLevels: IOrgLevel[];
}): ReactNode => {
	const t = useTranslations('job_templates');

	return !organizationStructureLevels.length ? null : (
		<Stack gap="sm">
			<Title c="#000000" order={6} mb="md">
				{t(role)}
			</Title>
			<SimpleGrid cols={{base: 1, md: 2, lg: 1, xl: 3}}>
				{organizationStructureLevels.map((level) => (
					<JobTemplatesFormAdminRoleItemLevelInputSection
						key={`${role}-${level._id}`}
						orgLevel={level}
						role={role}
					/>
				))}
			</SimpleGrid>
		</Stack>
	);
};

export default JobTemplatesFormAdminRoleItem;

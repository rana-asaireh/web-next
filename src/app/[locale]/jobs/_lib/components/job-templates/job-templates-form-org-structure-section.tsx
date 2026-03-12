import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getJobTemplateOrgStructureSchema} from '@jobs/_lib/utils/job-templates/job-templates-schema';
import {SimpleGrid, Stack, Title} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import JobTemplatesFormOrgStructureUnitsSection from './job-templates-form-org-structure-units-section';
import {useFormContext} from 'react-hook-form';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';

const JobTemplatesFormOrgStructureSection = (): ReactNode => {
	const t = useTranslations('job_templates');
	const locale = useLocale();
	const orgStructuresSchema = getJobTemplateOrgStructureSchema({locale, t});
	const {setValue} = useFormContext();
	const handleOrgStructureChange = () => {
		setValue('org_structure_units', []);
		setValue(FIXED_ROLES_KEYS.RECRUITER.pluralKey, []);
	};

	return (
		<Stack>
			<Title c="#000000" order={6}>
				{t('org_structure')}
			</Title>
			<SimpleGrid cols={{base: 1, md: 2, lg: 1, xl: 3}}>
				<KbInputsRenderer inputSchema={orgStructuresSchema} onInputChange={handleOrgStructureChange} />
			</SimpleGrid>
			<JobTemplatesFormOrgStructureUnitsSection />
		</Stack>
	);
};

export default JobTemplatesFormOrgStructureSection;

import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getJobTemplateOrgStructureSchema} from '@jobs/_lib/utils/job-templates/job-templates.schema';
import {SimpleGrid, Stack, Title} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import JobTemplatesFormOrgStructureUnitsSection from './job-templates-form-org-structure-units-section';
import {useFormContext} from 'react-hook-form';

const JobTemplatesFormOrgStructureSection = (): ReactNode => {
	const t = useTranslations('job_templates');
	const locale = useLocale();
	const orgStructuresSchema = getJobTemplateOrgStructureSchema({locale, t});
	const {getValues, reset} = useFormContext();

	return (
		<Stack>
			<Title c="#000000" order={6}>
				{t('org_structure')}
			</Title>
			<SimpleGrid cols={{base: 1, md: 2, lg: 1, xl: 3}}>
				<KbInputsRenderer
					inputSchema={orgStructuresSchema}
					onInputChange={() =>
						reset({
							...getValues(),
							org_structure_units: {},
							hiring_managers: {},
							approvers: {},
							business_partners: {},
							recruiters: []
						})
					}
				/>
			</SimpleGrid>
			<JobTemplatesFormOrgStructureUnitsSection />
		</Stack>
	);
};

export default JobTemplatesFormOrgStructureSection;

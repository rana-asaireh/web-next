import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getJobTemplateAdminRoleSchema} from '@jobs/_lib/utils/job-templates/job-templates-schema';
import {Box, Divider, SimpleGrid, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';

const JobTemplatesFormRecruitersInput = (): ReactNode => {
	const t = useTranslations('job_templates');

	return (
		<>
			<Divider mt="sm" />
			<Box p="md">
				<Stack gap="sm">
					<Title c="#000000" order={6} mb="md">
						{t('recruiters')}
					</Title>
					<SimpleGrid cols={{base: 1, md: 3}}>
						<KbInputsRenderer
							inputSchema={{
								...getJobTemplateAdminRoleSchema({t, role: 'recruiters', isRecruiterRole: true})
							}}
						/>
					</SimpleGrid>
				</Stack>
			</Box>
		</>
	);
};

export default JobTemplatesFormRecruitersInput;

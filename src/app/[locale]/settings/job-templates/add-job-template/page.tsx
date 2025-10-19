'use client';

import {Card, Stack} from '@mantine/core';
import JobTemplateForm from '@settings/_lib/components/job-templates/job-template-form';
import {JOB_TEMPLATE_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';

const NewJobTemplate = (): React.ReactNode => {
	return (
		<Stack>
			<KbBack route={JOB_TEMPLATE_SETTINGS_ROUTES.JOB_TEMPLATES} />
			<Card px={0} withBorder>
				<JobTemplateForm />
			</Card>
		</Stack>
	);
};

export default NewJobTemplate;

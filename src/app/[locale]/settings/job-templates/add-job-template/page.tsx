import {Card, Stack} from '@mantine/core';
import JobTemplateForm from '@settings/_lib/components/job-templates/job-template-form';
import JbBack from '@/core/ui/components/jb-back/jb-back';
import {useTranslations} from 'next-intl';
import {JOB_TEMPLATE_SETTINGS_ROUTES} from '@settings/_lib/constants/constants';

const NewJobTemplate = (): React.ReactNode => {
	const t = useTranslations('job_templates');

	return (
		<Stack>
			<JbBack
				title={t('add_new_template')}
				route={JOB_TEMPLATE_SETTINGS_ROUTES.JOB_TEMPLATES}
			/>
			<Card px={0} withBorder>
				<JobTemplateForm />
			</Card>
		</Stack>
	);
};

export default NewJobTemplate;

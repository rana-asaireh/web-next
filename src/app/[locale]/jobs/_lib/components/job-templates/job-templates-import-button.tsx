import React from 'react';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {getJobTemplatesImportButtonSchema} from '@jobs/_lib/utils/job-templates/job-templates-schema';
import {USER_JOB_TEMPLATE_PERMISSIONS} from '@jobs/_lib/permissions/jobs.job-templete.permissions';
import {KbButton} from '@bloovo/web-core/ui';
import {JobTemplatesImportModal} from '@jobs/_lib/components/job-templates/job-templates-import-modal';
import {useTranslations} from 'next-intl';
import {useJobTemplatesHeader} from '@jobs/_lib/hooks/job-templates/use-job-templates-header';

export const JobTemplatesImportButton = (): React.ReactElement => {
	const t = useTranslations('job_templates');
	const {closeImportModal, openImportModal, isImportModalOpened} = useJobTemplatesHeader();

	return (
		<>
			<KbProtected {...USER_JOB_TEMPLATE_PERMISSIONS.canUploadJobTemplates()}>
				<KbButton schema={getJobTemplatesImportButtonSchema({t})} onClick={openImportModal} />
			</KbProtected>
			<JobTemplatesImportModal isImportModalOpened={isImportModalOpened} closeImportModal={closeImportModal} />
		</>
	);
};

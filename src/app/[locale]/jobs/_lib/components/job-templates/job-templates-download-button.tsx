import React from 'react';
import {useJobTemplatesHeader} from '@jobs/_lib/hooks/job-templates/use-job-templates-header';
import {useTranslations} from 'next-intl';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {USER_JOB_TEMPLATE_PERMISSIONS} from '@jobs/_lib/permissions/jobs.job-templete.permissions';
import {KbButton} from '@bloovo/web-core/ui';
import {getJobTemplatesDownloadButtonSchema} from '@jobs/_lib/utils/job-templates/job-templates-schema';
import {JobTemplatesDownloadModal} from '@jobs/_lib/components/job-templates/job-templates-download-modal';

export const JobTemplatesDownloadButton = (): React.ReactElement => {
	const t = useTranslations('job_templates');
	const {isDownloadModalOpened, openDownloadModal, closeDownloadModal, onDownloadSubmit, isSubmitting, error} =
		useJobTemplatesHeader();

	return (
		<>
			<KbProtected {...USER_JOB_TEMPLATE_PERMISSIONS.canDownloadJobTemplates()}>
				<KbButton schema={getJobTemplatesDownloadButtonSchema({t})} onClick={openDownloadModal} />
			</KbProtected>
			<JobTemplatesDownloadModal
				isDownloadModalOpened={isDownloadModalOpened}
				closeDownloadModal={closeDownloadModal}
				onSubmit={onDownloadSubmit}
				isSubmitting={isSubmitting}
				error={error}
			/>
		</>
	);
};

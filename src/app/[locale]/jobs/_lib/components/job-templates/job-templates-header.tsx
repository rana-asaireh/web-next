import {useTranslations} from 'next-intl';
import {IconPlus} from '@tabler/icons-react';
import React from 'react';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {KbButton} from '@bloovo/web-core/ui';
import {JobTemplatesDownloadModal} from '@jobs/_lib/components/job-templates/job-templates-download-modal';
import {
	getJobTemplatesDownloadButtonSchema,
	getJobTemplatesImportButtonSchema
} from '@jobs/_lib/utils/job-templates/job-templates-schema';
import {JobTemplatesImportModal} from '@jobs/_lib/components/job-templates/job-templates-import-modal';
import {useJobTemplatesHeader} from '@jobs/_lib/hooks/job-templates/use-job-templates-header';
import {JOB_TEMPLATES_APIS} from '@jobs/_lib/constants/apis';
import {USER_JOB_TEMPLATE_PERMISSIONS} from '@jobs/_lib/permissions/jobs.job-templete.permissions';
import {useRouter} from 'next/navigation';
import {JOB_TEMPLATES_ROUTES} from '@jobs/_lib/constants/routes.constants';

export const JobTemplatesHeader = (): React.ReactElement => {
	const t = useTranslations('job_templates');
	const router = useRouter();
	const {
		isDownloadModalOpened,
		openDownloadModal,
		closeDownloadModal,
		onDownloadSubmit,
		isSubmitting,
		error,
		closeImportModal,
		openImportModal,
		isImportModalOpened
	} = useJobTemplatesHeader();

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', xl: 'nowrap'}}
			w="100%"
		>
			<KbProtected {...USER_JOB_TEMPLATE_PERMISSIONS.canDownloadJobTemplates()}>
				<KbButton schema={getJobTemplatesDownloadButtonSchema({t})} onClick={openDownloadModal} />
			</KbProtected>
			<KbProtected {...USER_JOB_TEMPLATE_PERMISSIONS.canUploadJobTemplates()}>
				<KbButton schema={getJobTemplatesImportButtonSchema({t})} onClick={openImportModal} />
			</KbProtected>
			<Box
				w={{
					base: '100%',
					xs: '50%'
				}}
				miw="166px"
			>
				<DropdownStatusSearch revalidateApiKey={JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_LIST} />
			</Box>
			<KbProtected {...USER_JOB_TEMPLATE_PERMISSIONS.canCreateJobTemplates()}>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							label: t('create_new'),
							leftSection: <IconPlus size={20} stroke={2} />,
							size: 'lg'
						}}
						onClick={() => router.push(JOB_TEMPLATES_ROUTES.JOB_TEMPLATES_CREATE)}
					/>
				</Box>
			</KbProtected>
			<JobTemplatesDownloadModal
				isDownloadModalOpened={isDownloadModalOpened}
				closeDownloadModal={closeDownloadModal}
				onSubmit={onDownloadSubmit}
				isSubmitting={isSubmitting}
				error={error}
			/>
			<JobTemplatesImportModal isImportModalOpened={isImportModalOpened} closeImportModal={closeImportModal} />
		</Flex>
	);
};

import {useTranslations} from 'next-intl';
import {IconPlus} from '@tabler/icons-react';
import React from 'react';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {KbButton} from '@bloovo/web-core/ui';
import {useJobTemplatesHeader} from '@settings/_lib/hooks/job-templates/use-job-templates-header';
import {JobTemplatesDownloadModal} from '@settings/_lib/components/job-templates/job-templates-download-modal';
import {JOB_TEMPLATES_APIS} from '@settings/_lib/constants/api';
import {getJobTemplatesDownload, getJobTemplatesImport} from '@settings/_lib/utils/job-templates/job-templates-schema';
import {JobTemplatesImportModal} from '@settings/_lib/components/job-templates/job-templates-import-modal';
import {USER_JOB_TEMPLATE_PERMISSIONS} from '@settings/_lib/permissions/settings.job-templete.permissions';

export const JobTemplatesHeaderActions = ({handleCreateDoc}: {handleCreateDoc: () => void}): React.ReactElement => {
	const t = useTranslations('job_templates');
	const {
		isDownloadModalOpened,
		openDownloadModal,
		closeDownloadModal,
		onDownloadSubmit,
		isSubmitting,
		error,
		closeImportModal,
		openImportModal,
		isImportModalOpened,
		openValidationModal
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
				<KbButton schema={getJobTemplatesDownload({t})} onClick={openDownloadModal} />
			</KbProtected>
			<KbProtected {...USER_JOB_TEMPLATE_PERMISSIONS.canUploadJobTemplates()}>
				<KbButton schema={getJobTemplatesImport({t})} onClick={openImportModal} />
			</KbProtected>
			<Box
				w={{
					base: '100%',
					xs: '50%'
				}}
				miw="166px"
			>
				<DropdownStatusSearch revalidateApiKey={JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_LIST} name="status" />
			</Box>
			<KbProtected {...USER_JOB_TEMPLATE_PERMISSIONS.canCreateJobTemplates()}>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							label: t('create_new'),
							leftSection: <IconPlus size={20} stroke={2} />,
							size: 'lg'
						}}
						onClick={handleCreateDoc}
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
			<JobTemplatesImportModal
				isImportModalOpened={isImportModalOpened}
				closeImportModal={closeImportModal}
				openValidationModal={openValidationModal}
			/>
		</Flex>
	);
};

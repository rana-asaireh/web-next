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
import {useScreen} from '@bloovo/web-core/hooks';
import {getJobTemplatesDownload, getJobTemplatesImport} from '@settings/_lib/utils/job-templates/job-templates.schema';
import {JobTemplatesImportModal} from '@settings/_lib/components/job-templates/job-templates-import-modal';
import {USER_JOB_TEMPLATE_PERMISSIONS} from '@users/_lib/constants/user.job-templete.permissions';

export const JobTemplatesHeaderActions = ({handleCreateDoc}: {handleCreateDoc: () => void}): React.ReactElement => {
	const t = useTranslations('job_templates');
	const {isMediumScreen, isXXXLScreen} = useScreen();
	const showButtonLabels = isMediumScreen || isXXXLScreen;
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
		<>
			<Flex gap="sm" w="100%" direction={{base: 'column', xs: 'row'}}>
				<Flex
					gap="sm"
					justify={{base: 'flex-start', md: 'flex-end'}}
					mb="sm"
					direction={{base: 'column', md: 'row'}}
					w="100%"
				>
					<Box
						w={{
							base: '100%',
							sm: '100%',
							md: 166
						}}
						miw={166}
					>
						<DropdownStatusSearch
							revalidateApiKey={JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_LIST}
							name="status"
						/>
					</Box>
					<KbProtected {...USER_JOB_TEMPLATE_PERMISSIONS.canDownloadJobTemplates()}>
						<KbButton schema={getJobTemplatesDownload({t, showButtonLabels})} onClick={openDownloadModal} />
					</KbProtected>
					<KbProtected {...USER_JOB_TEMPLATE_PERMISSIONS.canUploadJobTemplates()}>
						<KbButton schema={getJobTemplatesImport({t, showButtonLabels})} onClick={openImportModal} />
					</KbProtected>
					<KbProtected {...USER_JOB_TEMPLATE_PERMISSIONS.canCreateJobTemplates()}>
						<Box miw={136}>
							<KbButton
								schema={{
									fullWidth: showButtonLabels,
									label: t('create_new'),
									leftSection: <IconPlus size={20} stroke={2} />,
									size: 'lg'
								}}
								onClick={handleCreateDoc}
							/>
						</Box>
					</KbProtected>
				</Flex>
			</Flex>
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
		</>
	);
};

import {useTranslations} from 'next-intl';
import {IconDownload, IconFileDownload, IconPlus} from '@tabler/icons-react';
import React from 'react';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useJobTemplatesHeader} from '@settings/_lib/hooks/job-templates/use-job-templates-header';
import {JobTemplatesDownloadModal} from '@settings/_lib/components/job-templates/job-templates-download-modal';
import {JOB_TEMPLATES_APIS} from '@settings/_lib/constants/api';
import {FormProvider} from 'react-hook-form';
import {JobValidationErrorsModal} from '@settings/_lib/components/job-templates/job-templates-validation-errors-modal';
import {useScreen} from '@bloovo/web-core/hooks';

export const JobTemplatesHeaderActions = ({handleCreateDoc}: {handleCreateDoc: () => void}): React.ReactElement => {
	const t = useTranslations('job_templates');
	const {
		isDownloadModalOpened,
		openDownloadModal,
		closeDownloadModal,
		onDownloadSubmit,
		isSubmitting,
		error,
		methods,
		onFileUpload,
		inputSchema,
		onFileUploadStart,
		onFileUploadEnd,
		isValidationModalOpened,
		validationErrorsMessage,
		closeValidationModal
	} = useJobTemplatesHeader();
	const {isMediumScreen} = useScreen();

	return (
		<>
			<Flex gap="sm" w="100%" direction={{base: 'column', xs: 'row'}}>
				<Flex gap="sm" justify={{base: 'flex-start', md: 'flex-end'}} mb="sm" wrap={'wrap'}>
					<Box
						w={{
							base: '50%',
							md: 166
						}}
					>
						<DropdownStatusSearch
							revalidateApiKey={JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_LIST}
							name="status"
						/>
					</Box>
					<KbButton
						schema={{
							fullWidth: false,
							size: 'lg',
							label: isMediumScreen ? t('import') : undefined,
							leftSection: !isMediumScreen && <IconFileDownload size={20} stroke={2} />
						}}
						onClick={openDownloadModal}
					/>

					<FormProvider {...methods}>
						<form>
							<Box>
								<KbInputsRenderer
									inputSchema={{
										...inputSchema,
										label: isMediumScreen ? t('import') : undefined,
										leftSection: !isMediumScreen && <IconDownload size={20} stroke={2} />
									}}
									onFileUploadEnd={({key}) => {
										onFileUploadEnd({key});
										onFileUpload();
									}}
									onFileUploadStart={onFileUploadStart}
								/>
							</Box>
						</form>
					</FormProvider>
					<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()}>
						<Box
							w={{
								base: '50%',
								md: 137
							}}
						>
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
				</Flex>
			</Flex>
			<JobTemplatesDownloadModal
				isDownloadModalOpened={isDownloadModalOpened}
				closeDownloadModal={closeDownloadModal}
				onSubmit={onDownloadSubmit}
				isSubmitting={isSubmitting}
				error={error}
			/>
			<JobValidationErrorsModal
				isValidationModalOpened={isValidationModalOpened}
				validationErrorsMessage={validationErrorsMessage}
				closeValidationModal={closeValidationModal}
			/>
		</>
	);
};

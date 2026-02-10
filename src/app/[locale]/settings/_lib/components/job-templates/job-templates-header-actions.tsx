import {useTranslations} from 'next-intl';
import {IconArrowBarDown, IconArrowBarToUp, IconPlus} from '@tabler/icons-react';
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
	const {isMediumScreen} = useScreen();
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
					<Flex gap="sm" align="center" w={isMediumScreen ? '100%' : 'min-content'}>
						<Box w="50%" miw="166px">
							<DropdownStatusSearch
								revalidateApiKey={JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_LIST}
								name="status"
							/>
						</Box>
						<Box w={isMediumScreen ? '50%' : 'auto'}>
							<KbButton
								schema={{
									fullWidth: isMediumScreen,
									size: 'lg',
									children: isMediumScreen ? (
										t('download_job_templates')
									) : (
										<IconArrowBarToUp
											size={20}
											stroke={2}
											style={{
												transform: 'rotate(180deg)'
											}}
										/>
									),
									leftSection: isMediumScreen && (
										<IconArrowBarToUp
											size={20}
											stroke={2}
											style={{
												transform: 'rotate(180deg)'
											}}
										/>
									),
									variant: 'light'
								}}
								onClick={openDownloadModal}
							/>
						</Box>
					</Flex>
					<Flex gap="sm" align="center">
						<FormProvider {...methods}>
							<Box
								w={{
									base: '100%',
									md: '100%'
								}}
							>
								<KbInputsRenderer
									inputSchema={{
										...inputSchema,
										label: isMediumScreen ? t('import_job_templates') : undefined,
										leftSection: (
											<IconArrowBarDown
												size={20}
												stroke={2}
												style={{
													transform: 'rotate(180deg)'
												}}
											/>
										)
									}}
									onFileUploadEnd={({key}) => {
										onFileUploadEnd({key});
										onFileUpload();
									}}
									onFileUploadStart={onFileUploadStart}
								/>
							</Box>
						</FormProvider>
						<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()}>
							<Box w="100%">
								<KbButton
									schema={{
										fullWidth: isMediumScreen,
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

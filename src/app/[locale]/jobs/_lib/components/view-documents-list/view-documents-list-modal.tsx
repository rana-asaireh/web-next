import React from 'react';
import {Box, Flex} from '@mantine/core';
import HiringProcessDocument from '../hiring-process/candidate-hiring-process-management-panel/hiring-process-documents/hiring-process-document';
import JbNoResult from '@/core/ui/components/jb-no-result-found/jb-no-result';
import {useTranslations} from 'next-intl';
import useDocuments from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/hiring-process-documents/hooks/use-documents';
import {IconDownload} from '@tabler/icons-react';
import JbModal from '@core/ui/components/jb-modal/jb-modal';
import useDownloadDocuments from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/hiring-process-documents/hooks/use-download-documents';
import {MODAL_SIZE} from '@core/ui/components/jb-modal/models/modal.type';
import {Size} from '@core/ui/components/models/input-base.type';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import HiringProcessDocumentsLoading from '../hiring-process/candidate-hiring-process-management-panel/hiring-process-documents/hiring-process-documents-loading';

const ViewDocumentsListModal = ({
	applicationId,
	opened,
	closeDocumentsModal
}: {
	applicationId?: string;
	opened: boolean;
	closeDocumentsModal: () => void;
}): React.ReactNode => {
	const t = useTranslations('documents');

	const {data, isLoading: isLoadingGetDocuments} = useDocuments({
		jobApplicationId: opened ? applicationId : ''
	});
	const noResultsFound = !data?.length && !isLoadingGetDocuments;
	const {isLoading, setStartDownload} = useDownloadDocuments({
		t,
		jobApplicationId: applicationId
	});

	return (
		<JbModal
			modalSchema={{
				title: t('view_documents'),
				size: MODAL_SIZE.MD as Size,
				growSubmitButtons: true,
				closeIcon: true,
				submitLabel: t('download_all'),
				disabled: !data?.length || isLoading,
				leftIconSubmitButton: <IconDownload size={20} />,
				withoutFooter: !data?.length
			}}
			requiredPermissions={[USER_PERMISSIONS.DOWNLOAD_DOCUMENTS]}
			onSubmitClick={() => setStartDownload(true)}
			opened={opened}
			setOpened={closeDocumentsModal}
			isModalFooterDisabled={isLoading}
		>
			{isLoadingGetDocuments && <HiringProcessDocumentsLoading />}
			{noResultsFound && (
				<Box h={300}>
					<JbNoResult label={t('no_result_found')} />
				</Box>
			)}
			<Flex direction="column" gap="md">
				{data?.map((document) => {
					return (
						<Box px="md" key={document.document._id}>
							<HiringProcessDocument document={document} />
						</Box>
					);
				})}
			</Flex>
		</JbModal>
	);
};
export default ViewDocumentsListModal;

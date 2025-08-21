import React from 'react';
import {Box, Flex} from '@mantine/core';
import HiringProcessDocument from '../hiring-process/candidate-hiring-process-management-panel/hiring-process-documents/hiring-process-document';
import {useTranslations} from 'next-intl';
import useDocuments from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/hiring-process-documents/hooks/use-documents';
import {IconDownload} from '@tabler/icons-react';
import useDownloadDocuments from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/hiring-process-documents/hooks/use-download-documents';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import HiringProcessDocumentsLoading from '../hiring-process/candidate-hiring-process-management-panel/hiring-process-documents/hiring-process-documents-loading';
import {KbModal, MODAL_SIZE, Size, KbNoResult} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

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

	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return (
		<KbModal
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
			requiredPermissions={[
				USER_PERMISSIONS.JOB_OFFER_VIEW_UPLOADED_DOCUMENTS
			]}
			onSubmitClick={() => setStartDownload(true)}
			opened={opened}
			setOpened={closeDocumentsModal}
			isModalFooterDisabled={isLoading}
			allowedUserTypes={[USER_TYPE.ADMIN]}
			hasPermission={hasPermission}
			isAllowedUserTypeToPerformAction={isAllowedUserTypeToPerformAction}
		>
			{isLoadingGetDocuments && <HiringProcessDocumentsLoading />}
			{noResultsFound && (
				<Box h={300}>
					<KbNoResult label={t('no_result_found')} />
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
		</KbModal>
	);
};
export default ViewDocumentsListModal;
